import React, { useState, useEffect } from 'react';
import { Grid, Paper, Typography, Box, CircularProgress, Card, Divider } from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { Assessment, PeopleAltRounded, NewReleasesRounded, AutorenewRounded, CheckCircleRounded, ThumbUpRounded, CancelRounded } from '@mui/icons-material';
import api from '../api/axios';
import Leads from './Leads';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/leads/stats');
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  const chartData = stats?.byStatus.map((item) => ({
    name: item._id,
    value: item.count,
  })) || [];

  // Helper to extract specific stat counts
  const getCount = (statusName) => {
    const item = stats?.byStatus.find((s) => s._id === statusName);
    return item ? item.count : 0;
  };

  const kpiData = [
    { title: 'Total Leads', value: stats?.total || 0, icon: <PeopleAltRounded sx={{ fontSize: 40 }} />, bg: 'linear-gradient(135deg, #4F46E5 0%, #3B82F6 100%)' },
    { title: 'New Leads', value: getCount('New'), icon: <NewReleasesRounded sx={{ fontSize: 40 }} />, bg: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)' },
    { title: 'Contacted', value: getCount('Contacted'), icon: <AutorenewRounded sx={{ fontSize: 40 }} />, bg: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)' },
    { title: 'Qualified', value: getCount('Qualified'), icon: <ThumbUpRounded sx={{ fontSize: 40 }} />, bg: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)' },
    { title: 'Converted', value: getCount('Converted'), icon: <CheckCircleRounded sx={{ fontSize: 40 }} />, bg: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)' },
    { title: 'Lost', value: getCount('Lost'), icon: <CancelRounded sx={{ fontSize: 40 }} />, bg: 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)' },
  ];

  return (
    <Box sx={{ animation: 'fadeIn 0.5s ease-in' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Assessment sx={{ fontSize: 32, color: 'primary.main', mr: 1.5 }} />
        <Typography variant="h5" fontWeight="800" color="text.primary">
          Dashboard Overview
        </Typography>
      </Box>
      
      {/* Top row: KPI Cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {kpiData.map((kpi, index) => (
          <Grid xs={12} sm={6} md={4} lg={2} key={index}>
            <Card
              sx={{
                p: 2,
                display: 'flex',
                alignItems: 'center',
                background: kpi.bg,
                color: 'white',
                borderRadius: 4,
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-4px)' }
              }}
            >
              <Box sx={{ mr: 1.5, opacity: 0.9 }}>
                {React.cloneElement(kpi.icon, { sx: { fontSize: 32 } })}
              </Box>
              <Box sx={{ overflow: 'hidden' }}>
                <Typography variant="body2" fontWeight="600" sx={{ opacity: 0.9, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {kpi.title}
                </Typography>
                <Typography variant="h5" fontWeight="bold">
                  {kpi.value}
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      {/* Second row: Charts & Breakdown */}
      <Grid container spacing={4}>
        <Grid xs={12} md={7}>
          <Paper elevation={1} sx={{ p: 3, height: 320, borderRadius: 4, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" fontWeight="bold" color="text.primary" mb={2}>
              Leads Distribution by Status
            </Typography>
            <Box sx={{ flexGrow: 1, position: 'relative' }}>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} 
                      itemStyle={{ fontWeight: 'bold' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                  <Typography color="text.secondary" variant="body1">No data available to display</Typography>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>

        <Grid xs={12} md={5}>
          <Paper elevation={1} sx={{ p: 3, height: 320, borderRadius: 4 }}>
            <Typography variant="h6" fontWeight="bold" color="text.primary" mb={3}>
              Status Breakdown
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {stats?.byStatus.map((status, index) => (
                <Box key={status._id} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box 
                      sx={{ 
                        width: 12, 
                        height: 12, 
                        borderRadius: '50%', 
                        bgcolor: COLORS[index % COLORS.length],
                        mr: 2 
                      }} 
                    />
                    <Typography variant="body1" fontWeight="500" color="text.primary">
                      {status._id}
                    </Typography>
                  </Box>
                  <Typography variant="body1" fontWeight="bold">
                    {status.count}
                  </Typography>
                </Box>
              ))}
              {(!stats?.byStatus || stats.byStatus.length === 0) && (
                <Typography color="text.secondary">No stats available.</Typography>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
