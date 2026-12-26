# Date Inserter for Affinity

[English](./README.en.md)

[最新版をダウンロード](https://github.com/wandernewbie/affinity-insert-date/releases/latest)

Affinity（by Canva）で、選択したテキストオブジェクトの内容を、実行した日のローカル日付に置き換えるスクリプトです。日付は `YYYY/MM/DD` 形式（例：`2026/11/20`）で入力されます。

## 動作環境

- Affinity（by Canva）3.3.4
- Windows

## インストール方法

1. [Releases](https://github.com/wandernewbie/affinity-insert-date/releases) から配布用の `.afscript` ファイルをダウンロードします。
2. Affinity の **スクリプト** パネルを開きます。
3. パネルのメニューから **スクリプトをインポート** を選び、ダウンロードしたファイルを指定します。

## 使い方

1. Affinity で対象のドキュメントを開きます。
2. 日付を入れたいテキストオブジェクトを **1 つだけ** 選択します。
3. **スクリプト** パネルからインポートしたスクリプトを実行します。選択したオブジェクトの既存テキストはすべて日付に置き換わります。

ドキュメントが開いていない場合、テキストオブジェクトが 1 つだけ選択されていない場合、または複数フレームにリンクされたテキストフローの場合は、案内が表示されます。

## ソースコード

編集用の JavaScript は [affinity-insert-date.js](./affinity-insert-date.js) です。

## ライセンス

MIT License（[LICENSE](./LICENSE) を参照）。
