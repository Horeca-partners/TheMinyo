"""Read-only JSON endpoints used by the storefront."""

from django.core.cache import cache
from django.http import JsonResponse
from django.views.decorators.http import require_GET

from .models import Product

PRODUCTS_CACHE_KEY = "catalog:products:v1"
PRODUCTS_CACHE_SECONDS = 300
SEARCHABLE_FIELDS = ("name", "brand", "category")


def serialize_product(product):
    """Return a product as the storefront expects it, with camelCase keys."""
    return {
        "id": product.pk,
        "slug": product.slug,
        "name": product.name,
        "brand": product.brand,
        "category": product.category,
        "priceKzt": product.price_kzt,
        "description": product.description,
        "image": product.image_url,
        "label": product.label,
        "availability": product.availability,
        "featured": product.is_featured,
    }


def cached_product_list():
    """Return every product, serialized, reading the database only on a cache miss."""
    product_list = cache.get(PRODUCTS_CACHE_KEY)
    if product_list is None:
        product_list = [
            serialize_product(product)
            for product in Product.objects.all()
        ]
        cache.set(PRODUCTS_CACHE_KEY, product_list, timeout=PRODUCTS_CACHE_SECONDS)
    return product_list


def matches_query(product, query):
    """Whether the case-folded search text appears in any searchable field."""
    return any(query in product[field].casefold() for field in SEARCHABLE_FIELDS)


@require_GET
def health(request):
    return JsonResponse({"status": "ok"})


@require_GET
def products(request):
    """List products, optionally narrowed by ``?q=`` and ``?category=``.

    Both filters run in Python over the cached list, so a single cache entry
    serves every search and category.
    """
    product_list = cached_product_list()

    query = request.GET.get("q", "").strip().casefold()
    if query:
        product_list = [
            product
            for product in product_list
            if matches_query(product, query)
        ]

    category = request.GET.get("category", "").strip().casefold()
    if category and category != "all":
        product_list = [
            product
            for product in product_list
            if product["category"].casefold() == category
        ]

    return JsonResponse({"results": product_list})
