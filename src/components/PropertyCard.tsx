import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  LocationOn,
  Bed,
  Bathtub,
  Garage,
  Home,
  CalendarToday,
  Map,
} from "@mui/icons-material";
import { Property } from "../types";

interface PropertyCardProps {
  property: Property;
  onViewDetails?: (property: Property) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onViewDetails,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-AU", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const truncateDescription = (
    description: string,
    maxLength: number = 150
  ) => {
    if (description.length <= maxLength) return description;
    return description.substring(0, maxLength) + "...";
  };

  const getPropertyTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "house":
        return "primary";
      case "unit":
      case "apartment":
        return "secondary";
      case "townhouse":
        return "info";
      default:
        return "default";
    }
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 3,
        },
      }}
    >
      {/* Property Image Placeholder */}
      <CardMedia
        component="div"
        sx={{
          height: 200,
          background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Home sx={{ fontSize: 60, color: "white" }} />
      </CardMedia>

      <CardContent
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
      >
        {/* Price and Type */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography
            variant="h5"
            component="div"
            color="primary"
            fontWeight="bold"
          >
            {formatPrice(property.price)}
          </Typography>
          <Chip
            label={property.property_type}
            color={getPropertyTypeColor(property.property_type) as any}
            size="small"
          />
        </Box>

        {/* Address */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <LocationOn color="action" sx={{ mr: 1 }} />
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ flexGrow: 1 }}
          >
            {property.address.street}
          </Typography>
        </Box>

        {/* Property Details */}
        <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
          {property.attributes.bedrooms && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                minWidth: "fit-content",
              }}
            >
              <Bed color="action" sx={{ mr: 0.5, fontSize: 18 }} />
              <Typography variant="body2">
                {property.attributes.bedrooms} beds
              </Typography>
            </Box>
          )}
          {property.attributes.bathrooms && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                minWidth: "fit-content",
              }}
            >
              <Bathtub color="action" sx={{ mr: 0.5, fontSize: 18 }} />
              <Typography variant="body2">
                {property.attributes.bathrooms} baths
              </Typography>
            </Box>
          )}
          {property.attributes.garage_spaces && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                minWidth: "fit-content",
              }}
            >
              <Garage color="action" sx={{ mr: 0.5, fontSize: 18 }} />
              <Typography variant="body2">
                {property.attributes.garage_spaces} garage
              </Typography>
            </Box>
          )}
        </Box>

        {/* Land Size */}
        {property.attributes.land_size && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Land: {property.attributes.land_size} m²
          </Typography>
        )}

        <Divider sx={{ my: 2 }} />

        {/* Description */}
        <Typography variant="body2" sx={{ mb: 2, flexGrow: 1 }}>
          {truncateDescription(property.attributes.description)}
        </Typography>

        {/* Listing Date and Actions */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <CalendarToday color="action" sx={{ mr: 0.5, fontSize: 16 }} />
            <Typography variant="caption" color="text.secondary">
              Listed {formatDate(property.listing_date)}
            </Typography>
          </Box>
          <Tooltip title="View on Map">
            <IconButton size="small" color="primary">
              <Map />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;
