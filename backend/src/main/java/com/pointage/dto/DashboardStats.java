package com.pointage.dto;

import java.util.List;
import java.util.Map;

public class DashboardStats {
    private long totalEmployes;
    private long presentsAujourdhui;
    private long retardsAujourdhui;
    private long absentsAujourdhui;
    private double tauxPresence;
    private List<Map<String, Object>> presenceParJour;
    private List<Map<String, Object>> retardsParJour;
    private List<Map<String, Object>> topEmployes;

    public long getTotalEmployes() { return totalEmployes; }
    public void setTotalEmployes(long v) { this.totalEmployes = v; }
    public long getPresentsAujourdhui() { return presentsAujourdhui; }
    public void setPresentsAujourdhui(long v) { this.presentsAujourdhui = v; }
    public long getRetardsAujourdhui() { return retardsAujourdhui; }
    public void setRetardsAujourdhui(long v) { this.retardsAujourdhui = v; }
    public long getAbsentsAujourdhui() { return absentsAujourdhui; }
    public void setAbsentsAujourdhui(long v) { this.absentsAujourdhui = v; }
    public double getTauxPresence() { return tauxPresence; }
    public void setTauxPresence(double v) { this.tauxPresence = v; }
    public List<Map<String, Object>> getPresenceParJour() { return presenceParJour; }
    public void setPresenceParJour(List<Map<String, Object>> v) { this.presenceParJour = v; }
    public List<Map<String, Object>> getRetardsParJour() { return retardsParJour; }
    public void setRetardsParJour(List<Map<String, Object>> v) { this.retardsParJour = v; }
    public List<Map<String, Object>> getTopEmployes() { return topEmployes; }
    public void setTopEmployes(List<Map<String, Object>> v) { this.topEmployes = v; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final DashboardStats s = new DashboardStats();
        public Builder totalEmployes(long v) { s.totalEmployes = v; return this; }
        public Builder presentsAujourdhui(long v) { s.presentsAujourdhui = v; return this; }
        public Builder retardsAujourdhui(long v) { s.retardsAujourdhui = v; return this; }
        public Builder absentsAujourdhui(long v) { s.absentsAujourdhui = v; return this; }
        public Builder tauxPresence(double v) { s.tauxPresence = v; return this; }
        public Builder presenceParJour(List<Map<String, Object>> v) { s.presenceParJour = v; return this; }
        public Builder retardsParJour(List<Map<String, Object>> v) { s.retardsParJour = v; return this; }
        public Builder topEmployes(List<Map<String, Object>> v) { s.topEmployes = v; return this; }
        public DashboardStats build() { return s; }
    }
}
