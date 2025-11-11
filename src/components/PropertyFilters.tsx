import React from "react";
import {
  Paper,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Chip,
  IconButton,
  Collapse,
} from "@mui/material";
import { FilterList, ExpandMore, ExpandLess, Clear } from "@mui/icons-material";
import { PropertyFilters } from "../types";

interface PropertyFiltersProps {
  filters: PropertyFilters;
  onFiltersChange: (filters: PropertyFilters) => void;
  maxPrice: number;
}

const PropertyFiltersComponent: React.FC<PropertyFiltersProps> = ({
  filters,
  onFiltersChange,
  maxPrice,
}) => {
  const [expanded, setExpanded] = React.useState(false);

  const propertyTypes = ["House", "Unit", "Townhouse", "Apartment"];

  const handlePriceChange = (_: Event, newValue: number | number[]) => {
    const [min, max] = newValue as number[];
    onFiltersChange({
      ...filters,
      minPrice: min === 0 ? undefined : min,
      maxPrice: max === maxPrice ? undefined : max,
    });
  };

  const handleBedroomsChange = (value: number) => {
    onFiltersChange({
      ...filters,
      minBedrooms: value === 0 ? undefined : value,
    });
  };

  const handlePropertyTypeChange = (value: string) => {
    onFiltersChange({
      ...filters,
      propertyType: value === "All" ? undefined : value,
    });
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== undefined
  );

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <FilterList sx={{ mr: 1 }} />
          <Typography variant="h6">Filters</Typography>
          {hasActiveFilters && (
            <Chip
              label={`${
                Object.values(filters).filter((v) => v !== undefined).length
              } active`}
              size="small"
              color="primary"
              sx={{ ml: 1 }}
            />
          )}
        </Box>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          {hasActiveFilters && (
            <IconButton size="small" onClick={clearFilters} sx={{ mr: 1 }}>
              <Clear />
            </IconButton>
          )}
          <IconButton size="small" onClick={() => setExpanded(!expanded)}>
            {expanded ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </Box>
      </Box>

      <Collapse in={expanded}>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          {/* Price Range */}
          <Box sx={{ minWidth: 200, flex: 1 }}>
            <Typography gutterBottom>Price Range (AUD)</Typography>
            <Slider
              value={[filters.minPrice || 0, filters.maxPrice || maxPrice]}
              onChange={handlePriceChange}
              valueLabelDisplay="auto"
              min={0}
              max={maxPrice}
              step={50000}
              valueLabelFormat={(value) =>
                value === 0
                  ? "Any"
                  : new Intl.NumberFormat("en-AU", {
                      style: "currency",
                      currency: "AUD",
                      minimumFractionDigits: 0,
                    }).format(value)
              }
            />
          </Box>

          {/* Minimum Bedrooms */}
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel>Min Bedrooms</InputLabel>
            <Select
              value={filters.minBedrooms || 0}
              label="Min Bedrooms"
              onChange={(e) => handleBedroomsChange(Number(e.target.value))}
            >
              <MenuItem value={0}>Any</MenuItem>
              <MenuItem value={1}>1+</MenuItem>
              <MenuItem value={2}>2+</MenuItem>
              <MenuItem value={3}>3+</MenuItem>
              <MenuItem value={4}>4+</MenuItem>
              <MenuItem value={5}>5+</MenuItem>
            </Select>
          </FormControl>

          {/* Property Type */}
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>Property Type</InputLabel>
            <Select
              value={filters.propertyType || "All"}
              label="Property Type"
              onChange={(e) => handlePropertyTypeChange(e.target.value)}
            >
              <MenuItem value="All">All Types</MenuItem>
              {propertyTypes.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Collapse>
    </Paper>
  );
};

export default PropertyFiltersComponent;
