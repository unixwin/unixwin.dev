"""Create a fresh bilingual page from a local backup of the legacy archive.

Usage: python3 wrap-archive.py BACKUP.html NEW.html
Requires lxml. Does not fetch data or modify the input.
"""
import sys
from pathlib import Path
from html import escape
from lxml import html

source, output = map(Path, sys.argv[1:])
template = Path(__file__).with_name("archive-template.html").read_text(encoding="utf8")
legacy = html.fromstring(source.read_text(encoding="utf8"))
rows = legacy.xpath('//main//ol[contains(@class,"timeline")]/li/details')
if not rows or len(rows) != len(legacy.xpath("//main//details")):
    raise ValueError("Unexpected archive layout. Keep the original page.")
items = []
for row in rows:
    def field(name):
        nodes = row.xpath(f'./summary/span[@class="entry-{name}"]')
        if len(nodes) != 1:
            raise ValueError(f"Unexpected {name} field")
        return escape(nodes[0].text_content().strip())
    repo = field("repo")
    if repo not in {"niubash","rubash","WinuxCmd","niu-git","oh-my-niu"}:
        raise ValueError("Add a project filter before importing this archive.")
    version = field("version")
    if version == "Unreleased":
        version = '<span class="en" lang="en">Unreleased</span><span class="zh" lang="zh-CN">未发布</span>'
    date = field("date")
    if not date or date == "日期未知" or date.startswith("unreleased"):
        date = ""
    groups = []
    for group in row.xpath('./div[@class="entry-body"]/div'):
        title = escape(group.xpath("./h3")[0].text_content())
        lines = "".join("<li>"+escape(x.text_content())+"</li>" for x in group.xpath("./ul/li"))
        groups.append(f"<h3>{title}</h3><ul>{lines}</ul>")
    if not groups:
        if repo != 'niu-git' or row.xpath('./div[@class="entry-body"]')[0].text_content().strip():
            raise ValueError("No release notes detected")
        groups.append('<a href="https://github.com/unixwin/niu-git/releases">GitHub Releases ↗</a>')
    items.append(f'<details data-repo="{repo}"><summary>{repo} {version} {date}</summary>'+''.join(groups)+'</details>')
result = template.replace("<!--ARCHIVE-->", "\n".join(items))
if len(html.fromstring(result).xpath('//details[@data-repo]//li')) != len(legacy.xpath('//main//ol/li/details//li')):
    raise ValueError("Release note counts changed")
with output.open('x', encoding='utf8') as out:
    out.write(result)
print(len(items), "archive entries preserved")
