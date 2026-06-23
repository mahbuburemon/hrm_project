from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView

from rest_framework.permissions import IsAuthenticated

from rest_framework.response import Response


class AdminDashboard(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "admin":

            return Response(
                {"error":"Unauthorized"},
                status=403
            )

        return Response({
            "message":"Admin Dashboard"
        })


class ManagerDashboard(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "manager":

            return Response(
                {"error":"Unauthorized"},
                status=403
            )

        return Response({
            "message":"Manager Dashboard"
        })


class EmployeeDashboard(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "employee":

            return Response(
                {"error":"Unauthorized"},
                status=403
            )

        return Response({
            "message":"Employee Dashboard"
        })