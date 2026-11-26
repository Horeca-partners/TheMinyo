from django.contrib import admin

from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "brand",
        "category",
        "price_kzt",
        "availability",
        "is_featured",
    )
    list_filter = ("category", "brand", "availability", "is_featured")
    search_fields = ("name", "brand", "description")
    prepopulated_fields = {"slug": ("brand", "name")}
