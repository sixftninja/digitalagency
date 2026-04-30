export const mockMonitoringData = {
  organic_traffic: [
    { week: 'W1', sessions: 1240 }, { week: 'W2', sessions: 1380 },
    { week: 'W3', sessions: 1290 }, { week: 'W4', sessions: 1520 },
    { week: 'W5', sessions: 1480 }, { week: 'W6', sessions: 1650 },
    { week: 'W7', sessions: 1720 }, { week: 'W8', sessions: 1580 },
    { week: 'W9', sessions: 1890 }, { week: 'W10', sessions: 2010 },
    { week: 'W11', sessions: 1940 }, { week: 'W12', sessions: 2180 },
  ],
  keyword_rankings: [
    { keyword: 'seo agency london', current: 4, previous: 7, target: 1 },
    { keyword: 'digital marketing services', current: 12, previous: 15, target: 5 },
    { keyword: 'local seo company', current: 3, previous: 3, target: 1 },
    { keyword: 'content marketing agency', current: 8, previous: 11, target: 3 },
    { keyword: 'link building service', current: 6, previous: 9, target: 2 },
    { keyword: 'technical seo audit', current: 15, previous: 18, target: 5 },
    { keyword: 'ecommerce seo', current: 9, previous: 12, target: 4 },
    { keyword: 'seo consultant', current: 5, previous: 5, target: 2 },
    { keyword: 'organic search optimization', current: 11, previous: 14, target: 5 },
    { keyword: 'google ranking factors', current: 22, previous: 28, target: 10 },
  ],
  alerts: [
    { id: '1', type: 'ranking_drop', severity: 'warning', message: 'Keyword "digital marketing services" dropped 3 positions', triggered_at: new Date(Date.now() - 86400000).toISOString() },
    { id: '2', type: 'traffic_spike', severity: 'info', message: 'Organic traffic up 12% this week vs last week', triggered_at: new Date(Date.now() - 43200000).toISOString() },
    { id: '3', type: 'technical', severity: 'critical', message: 'Core Web Vitals: LCP degraded to 4.2s on mobile', triggered_at: new Date(Date.now() - 7200000).toISOString() },
  ],
  kpi_summary: {
    organic_sessions_this_month: 7820,
    organic_sessions_target: 8000,
    keywords_top_10: 6,
    keywords_top_10_target: 8,
    domain_authority: 34,
    leads_this_month: 24,
  }
}
