from rest_framework import serializers

class FleetLogSerializer(serializers.Serializer):
    class ActionChoices:
        CREATED = "CREATED"
        UPDATED = "UPDATED"
        MAINTENANCE = "MAINTENANCE"
        DISABLED = "DISABLED"

        CHOICES = [
            (CREATED, "Created"),
            (UPDATED, "Updated"),
            (MAINTENANCE, "Maintenance"),
            (DISABLED, "Disabled"),
        ]

    class SourceChoices:
        SYSTEM = "SYSTEM"
        MOBILE = "MOBILE"
        
        CHOICES = [
            (SYSTEM, "System"),
            (MOBILE, "Mobile"),
        ]

    vehicle_id = serializers.IntegerField()
    action = serializers.ChoiceField(choices=ActionChoices.CHOICES)
    note = serializers.CharField(required=False, allow_blank=True, default="")
    source = serializers.ChoiceField(choices=SourceChoices.CHOICES, default=SourceChoices.SYSTEM)
    created_at = serializers.DateTimeField(required=False)

class RentalEventSerializer(serializers.Serializer):
    class EventTypeChoices:
        CREATED = "CREATED"
        PICKED_UP = "PICKED_UP"
        RETURNED = "RETURNED"
        PAID = "PAID"
        CANCELLED = "CANCELLED"

        CHOICES = [
            (CREATED, "Created"),
            (PICKED_UP, "Picked Up"),
            (RETURNED, "Returned"),
            (PAID, "Paid"),
            (CANCELLED, "Cancelled"),
        ]

    class SourceChoices:
        WEB = "WEB"
        MOBILE = "MOBILE"
        SYSTEM = "SYSTEM"
        
        CHOICES = [
            (WEB, "Web"),
            (MOBILE, "Mobile"),
            (SYSTEM, "System"),
        ]

    rental_id = serializers.IntegerField()
    event_type = serializers.ChoiceField(choices=EventTypeChoices.CHOICES)
    source = serializers.ChoiceField(choices=SourceChoices.CHOICES, default=SourceChoices.WEB)
    note = serializers.CharField(required=False, allow_blank=True, default="")
    created_at = serializers.DateTimeField(required=False)
