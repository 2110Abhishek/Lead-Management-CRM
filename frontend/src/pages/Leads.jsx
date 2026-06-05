import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  IconButton,
  Chip,
  InputAdornment,
  Tooltip,
} from '@mui/material';
import {
  EditRounded as EditIcon,
  DeleteRounded as DeleteIcon,
  AddRounded as AddIcon,
  SearchRounded as SearchIcon,
  PeopleAltRounded,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import api from '../api/axios';
import LeadForm from '../components/LeadForm';

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const [openForm, setOpenForm] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  const fetchLeads = async () => {
    try {
      const { data } = await api.get(`/leads`, {
        params: {
          page: page + 1,
          limit: rowsPerPage,
          search,
        },
      });
      setLeads(data.leads);
      setTotal(data.total);
    } catch (error) {
      toast.error('Failed to fetch leads');
    }
  };

  useEffect(() => {
    fetchLeads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, rowsPerPage, search]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await api.delete(`/leads/${id}`);
        toast.success('Lead deleted successfully');
        fetchLeads();
      } catch (error) {
        toast.error('Failed to delete lead');
      }
    }
  };

  const handleOpenForm = (lead = null) => {
    setSelectedLead(lead);
    setOpenForm(true);
  };

  const handleCloseForm = (shouldRefresh = false) => {
    setOpenForm(false);
    setSelectedLead(null);
    if (shouldRefresh) fetchLeads();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return 'info';
      case 'Contacted': return 'warning';
      case 'Qualified': return 'primary';
      case 'Converted': return 'success';
      case 'Lost': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, mb: 4, gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <PeopleAltRounded sx={{ fontSize: 32, color: 'primary.main', mr: 1.5 }} />
          <Typography variant="h5" fontWeight="800" color="text.primary">
            Leads Management
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenForm()}
          sx={{ borderRadius: 2, px: 3, py: 1, whiteSpace: 'nowrap' }}
        >
          New Lead
        </Button>
      </Box>

      <Paper elevation={0} sx={{ mb: 3, p: 2, borderRadius: 3, display: 'flex', alignItems: 'center', border: '1px solid rgba(0,0,0,0.08)' }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search leads by name, email, or company..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
            sx: { borderRadius: 2, bgcolor: '#F9FAFB' }
          }}
        />
      </Paper>

      <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <Table sx={{ minWidth: 700 }}>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Company</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {leads.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <Box display="flex" flexDirection="column" alignItems="center" color="text.secondary">
                    <SearchIcon sx={{ fontSize: 60, opacity: 0.5, mb: 2 }} />
                    <Typography variant="h6">No leads found</Typography>
                    <Typography variant="body2">Try adjusting your search query or add a new lead.</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              leads.map((lead) => (
                <TableRow key={lead._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 }, transition: 'background 0.2s' }}>
                  <TableCell sx={{ fontWeight: 500, color: 'text.primary' }}>{lead.name}</TableCell>
                  <TableCell>{lead.companyName}</TableCell>
                  <TableCell>{lead.email}</TableCell>
                  <TableCell>{lead.phoneNumber}</TableCell>
                  <TableCell>
                    <Chip
                      label={lead.status}
                      color={getStatusColor(lead.status)}
                      size="small"
                      sx={{ fontWeight: 600, borderRadius: 1.5, px: 1 }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="Edit Lead">
                      <IconButton color="primary" onClick={() => handleOpenForm(lead)} sx={{ mr: 1, bgcolor: 'primary.50', '&:hover': { bgcolor: 'primary.100' } }}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Lead">
                      <IconButton color="error" onClick={() => handleDelete(lead._id)} sx={{ bgcolor: 'error.50', '&:hover': { bgcolor: 'error.100' } }}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          sx={{ borderTop: '1px solid rgba(224, 224, 224, 1)' }}
        />
      </TableContainer>

      {openForm && (
        <LeadForm
          open={openForm}
          handleClose={handleCloseForm}
          lead={selectedLead}
        />
      )}
    </Box>
  );
};

export default Leads;
