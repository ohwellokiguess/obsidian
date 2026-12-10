
const {
    Plugin,
    ItemView,
    TFile,
    TFolder,
    Menu,
    Modal,
    Setting,
    Notice,
    setIcon,
    normalizePath
} = require('obsidian');

const TYPE = 'note-tree-explorer';

class NameModal extends Modal {
    constructor(app, title, initial, cb) {
        super(app);

        this.title = title;
        this.value = initial;
        this.cb = cb;
    }

    onOpen() {
        this.contentEl.createEl('h3', {
            text: this.title
        });

        const input = this.contentEl.createEl('input', {
            type: 'text',
            value: this.value
        });

        input.style.width = '100%';

        const submit = async () => {
            const n = input.value.trim();

            if (!n)
                return;

            try {
                await this.cb(n);
                this.close();
            } catch (e) {
                new Notice(String(e.message || e));
            }
        };

        input.addEventListener('keydown', e => {
            if (e.key === 'Enter')
                submit();
        });

        new Setting(this.contentEl).addButton(b =>
            b.setButtonText('OK')
                .setCta()
                .onClick(submit)
        );

        input.focus();
        input.select();
    }

    onClose() {
        this.contentEl.empty();
    }
}


class Tree extends ItemView {
    constructor(leaf, plugin) {
        super(leaf);

        this.p = plugin;
    }

    getViewType() {
        return TYPE;
    }

    getDisplayText() {
        return 'Дерево заметок';
    }

    getIcon() {
        return 'git-fork';
    }

    async onOpen() {
        this.render();
    }

    async onClose() {
    }

    render() {
        const p = this.p;
        const app = this.app;
        const root = this.contentEl;

        const scroll = root.scrollTop;

        root.empty();
        root.addClass('nte');

        const bar = root.createDiv('nte-toolbar');

        const button = (icon, title, fn) => {
            const b = bar.createEl('button', {
                attr: {
                    title,
                    'aria-label': title
                }
            });

            setIcon(b, icon);

            b.onclick = fn;
        };

        button(
            'file-plus',
            'Новая заметка',
            () => p.create(null, app.vault.getRoot())
        );

        button(
            'folder-plus',
            'Новая папка',
            () => p.folder(app.vault.getRoot())
        );

        button(
            'chevrons-down-up',
            'Свернуть всё',
            () => {
                p.closed = new Set([
                    ...app.vault.getAllLoadedFiles()
                        .map(f => f.path)
                ]);

                p.changed();
            }
        );

        button(
            'refresh-cw',
            'Обновить',
            () => this.render()
        );

        const parents = p.parents();
        const children = new Map();

        for (const [child, parent] of parents) {
            if (!children.has(parent))
                children.set(parent, []);

            children.get(parent).push(
                app.vault.getAbstractFileByPath(child)
            );
        }

        const sort = a => a
            .filter(Boolean)
            .sort((a, b) =>
                (a instanceof TFolder ? 0 : 1) -
                (b instanceof TFolder ? 0 : 1) ||
                a.name.localeCompare(
                    b.name,
                    undefined,
                    { numeric: true }
                )
            );

        const draw = (f, host, depth) => {
            const folder = f instanceof TFolder;

            const kids = sort(
                folder
                    ? f.children.filter(
                        x => !parents.has(x.path)
                    )
                    : children.get(f.path) || []
            );

            const row = host.createDiv('nte-row');
            row.dataset.level = depth % 6;

            row.style.paddingInlineStart =
                `${depth * 15 + 4}px`;

            const toggle = row.createEl('button', {
                cls: 'nte-toggle',
                attr: {
                    'aria-label': 'Свернуть или развернуть'
                }
            });

            if (kids.length) {
                setIcon(
                    toggle,
                    p.closed.has(f.path)
                        ? 'chevron-right'
                        : 'chevron-down'
                );

                toggle.onclick = e => {
                    e.stopPropagation();

                    p.closed.has(f.path)
                        ? p.closed.delete(f.path)
                        : p.closed.add(f.path);

                    p.changed();
                };
            } else {
                toggle.disabled = true;
            }

            const icon = row.createSpan('nte-icon');

            setIcon(
                icon,
                folder
                    ? 'folder'
                    : kids.length
                        ? 'file-stack'
                        : 'file-text'
            );

            row.createSpan({
                cls: 'nte-name',
                text: folder
                    ? f.name
                    : f instanceof TFile &&
                      f.extension === 'md'
                        ? f.basename
                        : f.name
            });

            if (app.workspace.getActiveFile()?.path === f.path)
                row.addClass('is-active');

            // Открытие заметки и переключение ветки.

            row.onclick = () => {
                if (folder) {
                    p.closed.has(f.path)
                        ? p.closed.delete(f.path)
                        : p.closed.add(f.path);

                    p.changed();
                } else {
                    if (kids.length) {
                        if (p.closed.has(f.path)) {
                            p.closed.delete(f.path);
                        } else {
                            p.closed.add(f.path);
                        }

                        p.changed();
                    }

                    app.workspace
                        .getLeaf(false)
                        .openFile(f);
                }
            };

            // Контекстное меню.

            row.oncontextmenu = e => {
                e.preventDefault();

                p.menu(f, e);
            };

            // Перетаскивание заметок.

            if (f instanceof TFile && f.extension === 'md') {
                row.draggable = true;

                row.ondragstart = e => {
                    e.dataTransfer.setData(
                        'application/x-nte',
                        f.path
                    );

                    e.dataTransfer.effectAllowed = 'move';
                };
            }

            if (
                folder ||
                f instanceof TFile && f.extension === 'md'
            ) {
                row.ondragover = e => {
                    if (
                        e.dataTransfer.types.includes(
                            'application/x-nte'
                        )
                    ) {
                        e.preventDefault();

                        row.addClass('nte-drop');
                    }
                };

                row.ondragleave = () => {
                    row.removeClass('nte-drop');
                };

                row.ondrop = async e => {
                    e.preventDefault();
                    e.stopPropagation();

                    row.removeClass('nte-drop');

                    const child =
                        app.vault.getAbstractFileByPath(
                            e.dataTransfer.getData(
                                'application/x-nte'
                            )
                        );

                    if (!(child instanceof TFile))
                        return;

                    try {
                        if (folder) {
                            await p.setParent(child, null);

                            const dest = normalizePath(
                                (
                                    f.path === '/'
                                        ? ''
                                        : f.path + '/'
                                ) + child.name
                            );

                            if (dest !== child.path) {
                                await app.fileManager.renameFile(
                                    child,
                                    dest
                                );
                            }
                        } else {
                            await p.setParent(child, f);
                        }
                    } catch (err) {
                        new Notice(
                            String(err.message || err)
                        );
                    }
                };
            }

            // Отображение дочерних элементов.

            if (!p.closed.has(f.path)) {
                for (const k of kids)
                    draw(k, host, depth + 1);
            }
        };

        // Отображение корневых элементов.

        for (
            const f of sort(
                app.vault.getRoot().children.filter(
                    x => !parents.has(x.path)
                )
            )
        ) {
            draw(f, root, 0);
        }

        root.scrollTop = scroll;
    }
}


module.exports = class extends Plugin {
    async onload() {
        const data = await this.loadData();

        this.closed = new Set(data?.closed || []);

        this.registerView(
            TYPE,
            l => new Tree(l, this)
        );

        this.addRibbonIcon(
            'git-fork',
            'Дерево заметок',
            () => this.open()
        );

        this.addCommand({
            id: 'open-tree',
            name: 'Открыть дерево заметок',
            callback: () => this.open()
        });

        for (const ev of ['create', 'delete', 'rename']) {
            this.registerEvent(
                this.app.vault.on(
                    ev,
                    () => this.refresh()
                )
            );
        }

        this.registerEvent(
            this.app.metadataCache.on(
                'changed',
                () => this.refresh()
            )
        );

        this.registerEvent(
            this.app.workspace.on(
                'file-open',
                () => this.refresh()
            )
        );
    }

    async open() {
        let leaf =
            this.app.workspace.getLeavesOfType(TYPE)[0];

        if (!leaf) {
            leaf = this.app.workspace.getLeftLeaf(false);

            if (!leaf)
                return;

            await leaf.setViewState({
                type: TYPE,
                active: true
            });
        }

        this.app.workspace.revealLeaf(leaf);
    }

    refresh() {
        for (
            const l of this.app.workspace.getLeavesOfType(TYPE)
        ) {
            l.view.render();
        }
    }

    changed() {
        this.refresh();

        this.saveData({
            closed: [...this.closed]
        }).catch(e => new Notice(String(e)));
    }

    // Получение родительских связей.

    parents() {
        const map = new Map();

        for (const f of this.app.vault.getMarkdownFiles()) {
            let raw =
                this.app.metadataCache
                    .getFileCache(f)
                    ?.frontmatter
                    ?.parent;

            if (typeof raw !== 'string')
                continue;

            raw = raw
                .trim()
                .replace(/^\[\[|\]\]$/g, '')
                .split('|')[0];

            const target =
                this.app.metadataCache.getFirstLinkpathDest(
                    raw,
                    f.path
                );

            if (
                target instanceof TFile &&
                target.extension === 'md' &&
                target.path !== f.path
            ) {
                map.set(f.path, target.path);
            }
        }

        // Защита от циклического наследования.

        for (const start of [...map.keys()]) {
            const seen = new Set();

            let x = start;

            while (map.has(x)) {
                if (seen.has(x)) {
                    map.delete(x);
                    break;
                }

                seen.add(x);

                x = map.get(x);
            }
        }

        return map;
    }

    // Назначение родительской заметки.

    async setParent(child, parent) {
        if (parent) {
            const map = this.parents();

            let x = parent.path;

            while (x) {
                if (x === child.path)
                    throw Error(
                        'Циклическая связь запрещена'
                    );

                x = map.get(x);
            }
        }

        await this.app.fileManager.processFrontMatter(
            child,
            fm => {
                if (parent) {
                    fm.parent = `[[${parent.path}]]`;
                } else {
                    delete fm.parent;
                }
            }
        );

        if (parent)
            this.closed.delete(parent.path);

        this.changed();
    }

    // Проверка имени файла.

    valid(n) {
        if (
            !n ||
            /[\\/:*?"<>|\[\]#]/.test(n) ||
            n === '.' ||
            n === '..'
        ) {
            throw Error('Недопустимое имя');
        }

        return n;
    }

    // Создание заметки.

    create(parent, folder) {
        new NameModal(
            this.app,
            parent
                ? 'Создать дочернюю заметку'
                : 'Новая заметка',
            '',
            async n => {
                n = this.valid(n).replace(/\.md$/i, '');

                this.valid(n);

                const path = normalizePath(
                    (
                        folder.path === '/'
                            ? ''
                            : folder.path + '/'
                    ) + n + '.md'
                );

                const content = parent
                    ? '---\nparent: ' +
                      JSON.stringify(`[[${parent.path}]]`) +
                      '\n---\n'
                    : '';

                const f = await this.app.vault.create(
                    path,
                    content
                );

                this.closed.delete(folder.path);

                if (parent)
                    this.closed.delete(parent.path);

                this.changed();

                await this.app.workspace
                    .getLeaf(false)
                    .openFile(f);
            }
        ).open();
    }

    // Создание папки.

    folder(folder) {
        new NameModal(
            this.app,
            'Новая папка',
            '',
            async n => {
                await this.app.vault.createFolder(
                    normalizePath(
                        (
                            folder.path === '/'
                                ? ''
                                : folder.path + '/'
                        ) + this.valid(n)
                    )
                );

                this.closed.delete(folder.path);

                this.changed();
            }
        ).open();
    }

    // Контекстное меню.

    menu(f, e) {
        const m = new Menu();

        const add = (title, icon, fn) => {
            m.addItem(i =>
                i.setTitle(title)
                    .setIcon(icon)
                    .onClick(fn)
            );
        };

        if (f instanceof TFolder) {
            add(
                'Новая заметка',
                'file-plus',
                () => this.create(null, f)
            );

            add(
                'Новая папка',
                'folder-plus',
                () => this.folder(f)
            );
        } else if (f.extension === 'md') {
            add(
                'Создать дочернюю заметку',
                'file-plus',
                () => this.create(f, f.parent)
            );

            add(
                'Убрать родителя',
                'unlink',
                () => this.setParent(f, null)
                    .catch(e => new Notice(String(e)))
            );
        }

        // Переименование.

        add(
            'Переименовать',
            'pencil',
            () => new NameModal(
                this.app,
                'Переименовать',
                f instanceof TFile
                    ? f.basename
                    : f.name,
                async n => {
                    const name = this.valid(n) + (
                        f instanceof TFile && f.extension
                            ? '.' + f.extension
                            : ''
                    );

                    await this.app.fileManager.renameFile(
                        f,
                        normalizePath(
                            (
                                f.parent.path === '/'
                                    ? ''
                                    : f.parent.path + '/'
                            ) + name
                        )
                    );
                }
            ).open()
        );

        m.addSeparator();

        // Удаление.

        add(
            'Удалить',
            'trash',
            () => {
                if (confirm(`Удалить «${f.name}»?`)) {
                    this.app.fileManager.trashFile(f)
                        .catch(e => new Notice(String(e)));
                }
            }
        );

        m.showAtMouseEvent(e);
    }
};

