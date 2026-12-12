from app.config.source_catalog import load_source_catalog


def test_catalog_has_verified_source_types(test_settings) -> None:
    catalog = load_source_catalog(test_settings.source_config_path)

    assert len(catalog.sources) == 23
    rss_sources = [source for source in catalog.sources if source.source_type == "rss"]
    webpage_sources = [
        source for source in catalog.sources if source.source_type == "webpage"
    ]
    assert len(rss_sources) == 19
    assert len(webpage_sources) == 4
    assert len({source.id for source in catalog.sources}) == 23


def test_catalog_keeps_unverified_pages_disabled(test_settings) -> None:
    catalog = load_source_catalog(test_settings.source_config_path)
    webpage_sources = [
        source for source in catalog.sources if source.source_type == "webpage"
    ]

    assert all(source.enabled is False for source in webpage_sources)
    assert all(source.collection_method == "disabled" for source in webpage_sources)
    assert all(source.allow_html_scraping is False for source in webpage_sources)
    assert all(source.collect_content is False for source in catalog.sources)


def test_xinhua_feed_urls_come_from_official_directory(test_settings) -> None:
    catalog = load_source_catalog(test_settings.source_config_path)
    xinhua = next(source for source in catalog.sources if source.id == "xinhua_english")

    assert xinhua.homepage_url == "https://www.xinhuanet.com/english/rss/"
    assert len(xinhua.feeds) == 4
    assert all(
        feed.url.startswith("https://www.xinhuanet.com/english/rss/")
        for feed in xinhua.feeds
    )


def test_chinanews_uses_verified_official_rss_feeds(test_settings) -> None:
    catalog = load_source_catalog(test_settings.source_config_path)
    chinanews = next(source for source in catalog.sources if source.id == "chinanews")

    assert chinanews.language == "zh"
    assert chinanews.country_or_region == "China"
    assert chinanews.enabled is True
    assert {feed.url for feed in chinanews.feeds} == {
        "https://www.chinanews.com.cn/rss/scroll-news.xml",
        "https://www.chinanews.com.cn/rss/china.xml",
        "https://www.chinanews.com.cn/rss/world.xml",
        "https://www.chinanews.com.cn/rss/finance.xml",
    }


def test_asia_pacific_sources_are_configured_as_rss(test_settings) -> None:
    catalog = load_source_catalog(test_settings.source_config_path)
    sources = {source.id: source for source in catalog.sources}
    expected_regions = {
        "channelnewsasia": "Singapore",
        "scmp": "China (Hong Kong SAR)",
        "japantimes": "Japan",
        "koreaherald": "South Korea",
        "straitstimes": "Singapore",
        "thehindu": "India",
        "indianexpress": "India",
    }

    for source_id, region in expected_regions.items():
        source = sources[source_id]
        assert source.source_type == "rss"
        assert source.collection_method == "rss"
        assert source.enabled is True
        assert source.country_or_region == region
        assert source.feeds
