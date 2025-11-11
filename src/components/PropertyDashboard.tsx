import React, { useState, useEffect, useMemo } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  InputAdornment,
  CircularProgress,
  Alert,
  Paper,
  Chip,
  AppBar,
  Toolbar,
} from "@mui/material";
import { Search, Home, TrendingUp } from "@mui/icons-material";
import PropertyCard from "./PropertyCard";
import PropertyFilters from "./PropertyFilters";
import { Property, PropertyFilters as PropertyFiltersType } from "../types";
import { fetchProperties } from "../services/api";

const PropertyDashboard: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<PropertyFiltersType>({});

  // Load properties on component mount
  useEffect(() => {
    const loadProperties = async () => {
      try {
        setLoading(true);
        const data = await fetchProperties();
        setProperties(data);
        setFilteredProperties(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load properties"
        );
      } finally {
        setLoading(false);
      }
    };

    loadProperties();
  }, []);

  // Apply filters and search
  useEffect(() => {
    let filtered = properties;

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (property) =>
          property.area_name.toLowerCase().includes(query) ||
          property.attributes.description.toLowerCase().includes(query) ||
          property.address.street.toLowerCase().includes(query) ||
          property.address.sal.toLowerCase().includes(query)
      );
    }

    // Apply filters
    if (filters.minPrice !== undefined) {
      filtered = filtered.filter(
        (property) => property.price >= filters.minPrice!
      );
    }
    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter(
        (property) => property.price <= filters.maxPrice!
      );
    }
    if (filters.minBedrooms !== undefined) {
      filtered = filtered.filter(
        (property) =>
          property.attributes.bedrooms !== null &&
          property.attributes.bedrooms >= filters.minBedrooms!
      );
    }
    if (filters.propertyType !== undefined) {
      filtered = filtered.filter(
        (property) =>
          property.property_type.toLowerCase() ===
          filters.propertyType!.toLowerCase()
      );
    }

    setFilteredProperties(filtered);
  }, [properties, searchQuery, filters]);

  // Calculate statistics
  const stats = useMemo(() => {
    if (properties.length === 0) return null;

    const prices = properties.map((p) => p.price);
    const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    return {
      total: properties.length,
      avgPrice: Math.round(avgPrice),
      minPrice,
      maxPrice,
      filteredCount: filteredProperties.length,
    };
  }, [properties, filteredProperties]);

  const handleFiltersChange = (newFilters: PropertyFiltersType) => {
    setFilters(newFilters);
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          flexDirection: "column",
        }}
      >
        <CircularProgress size={60} sx={{ mb: 2 }} />
        <Typography variant="h6" color="text.secondary">
          Loading property data...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <>
      {/* Header */}
      <AppBar position="static" color="primary" sx={{ mb: 3 }}>
        <Toolbar>
          <Home sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Belmont North Property Dashboard
          </Typography>
          <Chip
            icon={<TrendingUp />}
            label={`${stats?.filteredCount || 0} Properties`}
            color="secondary"
            variant="outlined"
          />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        {/* Statistics */}
        {stats && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "1fr 1fr 1fr 1fr",
              },
              gap: 2,
              mb: 3,
            }}
          >
            <Paper sx={{ p: 2, textAlign: "center" }}>
              <Typography variant="h4" color="primary">
                {stats.total}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Properties
              </Typography>
            </Paper>
            <Paper sx={{ p: 2, textAlign: "center" }}>
              <Typography variant="h4" color="primary">
                ${stats.avgPrice.toLocaleString()}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Average Price
              </Typography>
            </Paper>
            <Paper sx={{ p: 2, textAlign: "center" }}>
              <Typography variant="h4" color="success.main">
                ${stats.minPrice.toLocaleString()}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Lowest Price
              </Typography>
            </Paper>
            <Paper sx={{ p: 2, textAlign: "center" }}>
              <Typography variant="h4" color="error.main">
                ${stats.maxPrice.toLocaleString()}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Highest Price
              </Typography>
            </Paper>
          </Box>
        )}

        {/* Search */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search properties by address, suburb, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
        </Paper>

        {/* Filters */}
        <PropertyFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          maxPrice={stats?.maxPrice || 2000000}
        />

        {/* Results */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            {filteredProperties.length} Properties Found
            {searchQuery && ` for "${searchQuery}"`}
          </Typography>
        </Box>

        {filteredProperties.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h6" color="text.secondary">
              No properties match your current filters.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Try adjusting your search criteria or clearing filters.
            </Typography>
          </Paper>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                lg: "1fr 1fr 1fr",
              },
              gap: 3,
            }}
          >
            {filteredProperties.map((property) => (
              <Box key={property.gnaf_pid}>
                <PropertyCard property={property} />
              </Box>
            ))}
          </Box>
        )}
      </Container>
    </>
  );
};

export default PropertyDashboard;
