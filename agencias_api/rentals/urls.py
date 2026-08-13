from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import VehicleViewSet, RentalViewSet
from .mongo_views import fleet_logs_list_create, rental_events_list_create

router = DefaultRouter()
router.register(r"vehicles", VehicleViewSet, basename="vehicles")
router.register(r"rentals", RentalViewSet, basename="rentals")

urlpatterns = [
    # Endpoints de MongoDB (Sección 2)
    path("fleet-logs/", fleet_logs_list_create),
    path("rental-events/", rental_events_list_create),
]
urlpatterns += router.urls
