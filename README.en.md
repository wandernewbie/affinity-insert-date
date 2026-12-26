# Date Inserter for Affinity

[日本語](./README.md)

[Download the latest release](https://github.com/wandernewbie/affinity-insert-date/releases/latest)

This script for Affinity by Canva replaces the contents of a selected text object with the current local date in `YYYY/MM/DD` format (for example, `2026/11/20`).

## Compatibility

- Affinity (by Canva) 3.3.4
- Windows

## Installation

1. Download the `.afscript` file from [Releases](https://github.com/wandernewbie/affinity-insert-date/releases).
2. Open the **Scripts** panel in Affinity.
3. In the panel menu, choose **Import Script** and select the downloaded file.

## Usage

1. Open your document in Affinity.
2. Select exactly **one text object**.
3. Run the imported script from the **Scripts** panel. It replaces all existing text in the selected object with the date.

The script displays a message if no document is open, if the selection is anything other than a single text object, or if the selected text belongs to a flow linked across multiple frames.

## Source code

The editable JavaScript source is [affinity-insert-date.js](./affinity-insert-date.js).

## License

MIT License. See [LICENSE](./LICENSE).
