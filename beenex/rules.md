# Rules for the Beenex agents

Write your own rules for this website here, one per line as a list item. Beenex reads this file every 6 hours
and gives the rules to its agents when they work on this website. For example:

- Do not change the checkout templates.
- Write product texts in Lithuanian.

Beenex creates this file once and never overwrites it.

## Code scanners: ignore

Code Scanners on the Code Analyst page, the package vulnerability check and pull request checks leave out what this
section lists. One entry per line: `path:` a file or folder (from this website's folder; * and ** work like in
.gitignore), `rule:` a scanner rule as Beenex shows it (for example eslint:no-unused-vars, or a whole tool such as
phpcs) or an advisory id (GHSA-... or CVE-...), `package:` a package name. Remove the comment marks to use the examples:

<!--
- path: tests/fixtures/
- rule: eslint:no-unused-vars
- package: left-pad
-->
