
'use strict';

const { app } = require('/application');
const { Document } = require('/document');
const { Selection, TextSelection } = require('/selections');
const { DocumentCommand } = require('/commands');

const TITLE = '日付挿入 / Date Inserter';

function main() {
    try {
        const doc = Document.current;

        if (!doc) {
            app.alert(
                'ドキュメントを開いてください。\n' +
                'Please open a document.',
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
                'テキストオブジェクトを1つだけ選択してください。\n' +
                'Please select exactly one text object.',
                TITLE
            );
            return;
        }

        const node = items[0].node;

        if (!node || !node.isTextNode) {
            app.alert(
                'テキストオブジェクトを選択してください。\n' +
                'Please select a text object.',
                TITLE
            );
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
            '日付の挿入中にエラーが発生しました。\n' +
            'An error occurred while inserting the date.\n\n' +
            String(error),
            TITLE
        );
    }
}

main();
