
import re
import ipaddress
from urllib.parse import urlparse


def extract_features(url):
    url = url.strip().lower()
    parsed = urlparse(url)

    hostname = parsed.hostname or ""

    try:
        ipaddress.ip_address(hostname)
        has_ip = 1
    except ValueError:
        has_ip = 0

    suspicious_words = [
        "login", "verify", "account",
        "secure", "update", "bank",
        "password", "confirm", "signin",
        "urgent"
    ]

    features = {
        "url_length": len(url),

        "hostname_length": len(hostname),

        "dot_count": url.count("."),

        "hyphen_count": url.count("-"),

        "digit_count": sum(
            char.isdigit() for char in url
        ),

        "special_count": len(
            re.findall(r"[@?=&%]", url)
        ),

        "has_ip": has_ip,

        "has_https": int(
            parsed.scheme == "https"
        ),

        "has_at": int("@" in url),

        "suspicious_words": sum(
            word in url
            for word in suspicious_words
        ),

        "subdomain_count": max(
            0, hostname.count(".") - 1
        ),

        "path_length": len(parsed.path),

        "query_length": len(parsed.query),

        "slash_count": url.count("/")
    }

    return features


if __name__ == "__main__":
    url = input("Enter URL: ")

    result = extract_features(url)

    print("\nExtracted Features:")

    for name, value in result.items():
        print(f"{name}: {value}")
