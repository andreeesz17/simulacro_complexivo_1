from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Vehicle, Rental
from .serializers import VehicleSerializer, RentalSerializer
from rest_framework.permissions import BasePermission, SAFE_METHODS

class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)

class VehicleViewSet(viewsets.ModelViewSet):
    queryset = Vehicle.objects.all().order_by("id")
    serializer_class = VehicleSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ["plate", "brand"]
    ordering_fields = ["id", "brand", "daily_rate"]

    def get_permissions(self):
        # Público: listar y crear vehículos (para pruebas rápidas de la Captura 19)
        if self.action in ["list", "create"]:
            return [AllowAny()]
        return super().get_permissions()


class RentalViewSet(viewsets.ModelViewSet):
    queryset = Rental.objects.select_related("vehicle").all().order_by("-id")
    serializer_class = RentalSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ["vehicle", "status"]
    search_fields = ["customer_name", "status"]
    ordering_fields = ["id", "created_at"]

    def get_permissions(self):
        # Público: listar alquileres (según PDF podría ser público o no, dejamos listar público para probar)
        if self.action in ["list", "create"]:
            return [AllowAny()]
        return super().get_permissions()

    def perform_create(self, serializer):
        # Primero guardamos el registro en PostgreSQL
        rental = serializer.save()
        
        # Luego insertamos el evento en MongoDB
        try:
            from datetime import datetime
            from .mongo import db
            events_col = db["rental_events"]
            events_col.insert_one({
                "rental_id": rental.id,
                "event_type": "CREATED",
                "source": "SYSTEM",
                "note": "Alquiler registrado desde backend SQL",
                "created_at": datetime.now()
            })
        except Exception as e:
            print("Error al guardar en MongoDB:", e)
