/**
 * name: insert-date
 * description: Insert today's date into the selected text object.
 * version: 1.0.0
 * author: Wandernewbie
 */

'use strict';

const { app } = require('/application');
const { Document } = require('/document');
const { Selection, TextSelection } = require('/selections');
const { DocumentCommand } = require('/commands');

// UI text is kept separate from the script logic. Add another language by
// adding a locale entry here; missing keys fall back to English.
const MESSAGES = {
    ja: {
        title: '日付挿入',
        noDocument: 'ドキュメントを開いてください。',
        selectOneTextObject: 'テキストオブジェクトを1つだけ選択してください。',
        selectTextObject: 'テキストオブジェクトを選択してください。',
        linkedTextFlow: 'リンクされたテキストフレームでは実行できません。テキストフローを解除してから実行してください。',
        insertError: '日付の挿入中にエラーが発生しました。',
    },
    en: {
        title: 'Date Inserter',
        noDocument: 'Please open a document.',
        selectOneTextObject: 'Please select exactly one text object.',
        selectTextObject: 'Please select a text object.',
        linkedTextFlow: 'This script cannot run on linked text frames. Unlink the text flow and try again.',
        insertError: 'An error occurred while inserting the date.',
    },
};

function detectLanguage() {
    try {
        const { Locale } = require('/locale.js');
        const code = Locale.current.isoCode;
        if (typeof code === 'string' && code.length > 0) {
            return code.split(/[-_]/)[0].toLowerCase();
        }
    } catch (error) {
        // If locale information is unavailable, use the English fallback.
    }
    return 'en';
}

function createTranslator(language) {
    const selected = MESSAGES[language] || {};
    const fallback = MESSAGES.en;
    return key => selected[key] ?? fallback[key] ?? key;
}

const t = createTranslator(detectLanguage());
const TITLE = t('title');

function main() {
    try {
        const doc = Document.current;

        if (!doc) {
            app.alert(
                t('noDocument'),
                TITLE
            );
            return;
        }

        const items = [];

        for (const item of doc.selection.items) {
            items.push(item);
        }

        if (items.length !== 1) {
            app.alert(
                t('selectOneTextObject'),
                TITLE
            );
            return;
        }

        const node = items[0].node;

        if (!node || !node.isTextNode) {
            app.alert(
                t('selectTextObject'),
                TITLE
            );
            return;
        }

        // storyRange spans the whole text flow. Avoid replacing text in other
        // linked frames when the user selected only one frame.
        const textFrame = node.textFrameInterface;
        if (textFrame && textFrame.isMultiFrameTextFlow) {
            app.alert(t('linkedTextFlow'), TITLE);
            return;
        }

        // 今日の日付を YYYY/MM/DD 形式に整形する。
        // Format today's date as YYYY/MM/DD.
        const now = new Date();

        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');

        const dateText = `${yyyy}/${mm}/${dd}`;

        // テキスト全体を選択する。
        // Select the entire text range.
        const range = node.storyRange;

        const selection = Selection.create(doc, node, true);

        const textSelection = TextSelection.create([{
            begin: range.begin,
            end: range.end
        }]);

        selection.addSubSelectionForNode(node, textSelection);

        // テキスト全体を日付に置き換える。
        // Replace the entire text with the date.
        const command = DocumentCommand.createSetText(
            selection,
            dateText
        );

        doc.executeCommand(command);

    } catch (error) {
        app.alert(
            t('insertError') + '\n\n' +
            String(error),
            TITLE
        );
    }
}

main();
