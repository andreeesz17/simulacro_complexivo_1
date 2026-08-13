from rest_framework import serializers
from .models import Vehicle, Rental

class VehicleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vehicle
        fields = ["id", "plate", "brand", "daily_rate", "is_available"]

class RentalSerializer(serializers.ModelSerializer):
    vehicle_plate = serializers.CharField(source="vehicle.plate", read_only=True)
    vehicle_brand = serializers.CharField(source="vehicle.brand", read_only=True)

    class Meta:
        model = Rental
        fields = ["id", "vehicle", "vehicle_plate", "vehicle_brand", "customer_name", "total", "status", "created_at"]
