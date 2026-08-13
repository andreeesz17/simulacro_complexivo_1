from django.db import models

class Vehicle(models.Model):
    plate = models.CharField(max_length=10, unique=True)
    brand = models.CharField(max_length=40)
    daily_rate = models.DecimalField(max_digits=10, decimal_places=2)
    is_available = models.BooleanField(default=True)

    class Meta:
        db_table = 'vehicles'

    def __str__(self):
        return f"{self.brand} ({self.plate})"

class Rental(models.Model):
    class Status(models.TextChoices):
        RESERVED = 'RESERVED', 'Reserved'
        ACTIVE = 'ACTIVE', 'Active'
        CLOSED = 'CLOSED', 'Closed'
        CANCELLED = 'CANCELLED', 'Cancelled'

    vehicle = models.ForeignKey(Vehicle, on_delete=models.PROTECT, related_name='rentals')
    customer_name = models.CharField(max_length=120)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=Status.choices)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'rentals'

    def __str__(self):
        return f"Rental {self.id} - {self.customer_name} ({self.status})"
