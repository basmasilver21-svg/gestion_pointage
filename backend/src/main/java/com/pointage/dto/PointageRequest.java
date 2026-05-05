package com.pointage.dto;

public class PointageRequest {
    private Double latitude;
    private Double longitude;
    private String qrCode;
    private String type;

    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
    public String getQrCode() { return qrCode; }
    public void setQrCode(String qrCode) { this.qrCode = qrCode; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
}
