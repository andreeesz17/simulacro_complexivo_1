from datetime import datetime
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status
from bson import ObjectId
from bson.errors import InvalidId
from .mongo import db
from .mongo_serializers import FleetLogSerializer, RentalEventSerializer

fleet_col = db["fleet_logs"]
events_col = db["rental_events"]

def fix_id(doc):
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc

def oid_or_none(id_str: str):
    try:
        return ObjectId(id_str)
    except InvalidId:
        return None

# ================================
# FLEET LOGS
# ================================
@api_view(["GET", "POST"])
@permission_classes([AllowAny]) # Dejado público para facilitar consumo móvil en examen
def fleet_logs_list_create(request):
    if request.method == "GET":
        q = dict(request.query_params)
        # Convertir vehicle_id a entero si viene en string
        if "vehicle_id" in q:
            try:
                q["vehicle_id"] = int(q["vehicle_id"])
            except ValueError:
                pass
        
        docs = [fix_id(d) for d in fleet_col.find(q)]
        return Response(docs)

    serializer = FleetLogSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    data = serializer.validated_data
    if "created_at" not in data:
        data["created_at"] = datetime.now()

    res = fleet_col.insert_one(data)
    doc = fleet_col.find_one({"_id": res.inserted_id})
    return Response(fix_id(doc), status=status.HTTP_201_CREATED)

# ================================
# RENTAL EVENTS
# ================================
@api_view(["GET", "POST"])
@permission_classes([AllowAny]) # Dejado público para facilitar consumo móvil en examen
def rental_events_list_create(request):
    if request.method == "GET":
        q = dict(request.query_params)
        # Convertir rental_id a entero si viene en string
        if "rental_id" in q:
            try:
                q["rental_id"] = int(q["rental_id"])
            except ValueError:
                pass

        docs = [fix_id(d) for d in events_col.find(q)]
        return Response(docs)

    serializer = RentalEventSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    data = serializer.validated_data
    if "created_at" not in data:
        data["created_at"] = datetime.now()

    res = events_col.insert_one(data)
    doc = events_col.find_one({"_id": res.inserted_id})
    return Response(fix_id(doc), status=status.HTTP_201_CREATED)
