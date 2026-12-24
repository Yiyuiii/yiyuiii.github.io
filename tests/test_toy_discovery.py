from pathlib import Path
from urllib.parse import urlsplit

import yaml


ROOT = Path(__file__).resolve().parents[1]
LANGUAGES = ("zh", "en")


def load(name):
    return yaml.safe_load((ROOT / "_data" / f"toy_{name}.yml").read_text(encoding="utf-8"))


def check_text(item, *fields):
    for key in fields:
        values = item[key]
        assert set(values) == set(LANGUAGES)
        assert all(isinstance(value, str) and value.strip() for value in values.values())


def check_link(item):
    check_text(item, "url")
    for value in item["url"].values():
        url = urlsplit(value)
        assert url.scheme == "https" and url.hostname and not url.username
        assert not any(ch.isspace() for ch in value)


def test_bilingual_shelves_and_nonduplicated_game_pool():
    copy = load("discovery")
    assert copy["zh"].keys() == copy["en"].keys()
    assert copy["zh"]["scope"].keys() == copy["en"]["scope"].keys() == {"cn", "global", "both"}
    ids = set()
    guests = {lang: set() for lang in LANGUAGES}
    sites = load("games")["sites"]
    assert [site["id"] for site in sites] == ["orchidlines", "masu-puzzle"]
    for site in sites:
        assert site["id"] not in ids
        ids.add(site["id"])
        check_text(site, "name", "language", "description")
        check_link(site)
        assert site["scope"] in copy["zh"]["scope"]
        assert site["games"]
        for game in site["games"]:
            assert game["id"] not in ids
            ids.add(game["id"])
            check_text(game, "title", "description")
            check_link(game)
            for lang, href in game["url"].items():
                assert urlsplit(href).hostname == urlsplit(site["url"][lang]).hostname
                assert href not in guests[lang]
                guests[lang].add(href)
    resources = load("resources")
    assert set(resources) == {"tools", "explore"}
    for shelf in resources.values():
        assert 3 <= len(shelf) <= 5
        for use in shelf:
            assert use["id"] not in ids
            ids.add(use["id"])
            check_text(use, "title")
            links = use["links"]
            assert [entry["scope"] for entry in links] in (["both"], ["global"], ["cn"], ["cn", "global"])
            for entry in links:
                check_text(entry, "name", "note")
                check_link(entry)
            for lang in LANGUAGES:
                urls = {entry["url"][lang] for entry in links}
                assert len(urls) == len(links)
                assert urls.isdisjoint(guests[lang])
