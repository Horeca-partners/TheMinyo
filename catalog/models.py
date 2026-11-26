from django.db import models
from django.utils.text import slugify


class Product(models.Model):
    class Availability(models.TextChoices):
        IN_STOCK = "in_stock", "In stock"
        SOLD_OUT = "sold_out", "Sold out"
        PREORDER = "preorder", "Pre-order"

    slug = models.SlugField(unique=True, max_length=180)
    name = models.CharField(max_length=180)
    brand = models.CharField(max_length=100)
    category = models.CharField(max_length=80)
    price_kzt = models.PositiveIntegerField()
    description = models.TextField(blank=True)
    image_url = models.URLField(blank=True)
    label = models.CharField(max_length=80, blank=True)
    availability = models.CharField(
        max_length=16,
        choices=Availability.choices,
        default=Availability.IN_STOCK,
    )
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-is_featured", "name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(f"{self.brand}-{self.name}")
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.brand} — {self.name}"
