import api from "./api";

//The backend identifies the user from the session cookie, 
//so none of these calls ever send or need a user id

export async function createIncident(incident) {
    const response = await api.post("/incidents", incident);
    return response.data;
}

export async function getMyIncidents() {
    const response = await api.get("/incidents/mine");
    return response.data;
}

export async function getAllIncidents() {
    const response = await api.get("/incidents/admin/all");
    return response.data;
}

export async function updateIncidentStatus(incidentId, status){
    const response = await api.patch(
        `/incidents/admin/${incidentsId}/status`,
        { status }
    );

    return response.data;
}