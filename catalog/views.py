from django.core.cache import cache
from django.http import JsonResponse
from django.views.decorators.http import require_GET

from .models import Product


def serialize_product(product):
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


@require_GET
def health(request):
    return JsonResponse({"status": "ok"})


@require_GET
def products(request):
    cache_key = "catalog:products:v1"
    product_list = cache.get(cache_key)
    if product_list is None:
        product_list = [
            serialize_product(product)
            for product in Product.objects.all()
        ]
        cache.set(cache_key, product_list, timeout=300)

    query = request.GET.get("q", "").strip().casefold()
    category = request.GET.get("category", "").strip().casefold()
    if query:
        product_list = [
            product
            for product in product_list
            if query in product["name"].casefold()
            or query in product["brand"].casefold()
            or query in product["category"].casefold()
        ]
    if category and category != "all":
        product_list = [
            product
            for product in product_list
            if product["category"].casefold() == category
        ]
    return JsonResponse({"results": product_list})
