import React, { useState, useEffect } from 'react';
import { FiMap, FiMapPin } from 'react-icons/fi';
import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import Button from '../common/Button';
import { DISTRICTS, PROVINCES, SOIL_TYPES, WATER_SOURCES } from '../../utils/constants';
// eslint-disable-next-line no-unused-vars
import validationService from '../../services/validation';

const FarmForm = ({ farm, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    district: '',
    province: '',
    total_area_acres: '',
    latitude: '',
    longitude: '',
    soil_type: '',
    water_source: '',
    description: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (farm) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        name: farm.name || '',
        location: farm.location || '',
        district: farm.district || '',
        province: farm.province || '',
        total_area_acres: farm.total_area_acres || '',
        latitude: farm.latitude || '',
        longitude: farm.longitude || '',
        soil_type: farm.soil_type || '',
        water_source: farm.water_source || '',
        description: farm.description || '',
      });
    }
  }, [farm]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Farm name is required';
    }

    if (formData.total_area_acres && isNaN(formData.total_area_acres)) {
      newErrors.total_area_acres = 'Must be a valid number';
    }

    if (formData.latitude && (isNaN(formData.latitude) || formData.latitude < -90 || formData.latitude > 90)) {
      newErrors.latitude = 'Invalid latitude';
    }

    if (formData.longitude && (isNaN(formData.longitude) || formData.longitude < -180 || formData.longitude > 180)) {
      newErrors.longitude = 'Invalid longitude';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Convert string numbers to floats
    const submitData = {
      ...formData,
      total_area_acres: formData.total_area_acres ? parseFloat(formData.total_area_acres) : null,
      latitude: formData.latitude ? parseFloat(formData.latitude) : null,
      longitude: formData.longitude ? parseFloat(formData.longitude) : null,
    };

    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Farm Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="My Farm"
          icon={FiMap}
          required
        />

        <Input
          label="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Village/Town"
          icon={FiMapPin}
        />

        <Select
          label="District"
          name="district"
          value={formData.district}
          onChange={handleChange}
          options={DISTRICTS}
          placeholder="Select district"
        />

        <Select
          label="Province"
          name="province"
          value={formData.province}
          onChange={handleChange}
          options={PROVINCES}
          placeholder="Select province"
        />

        <Input
          label="Total Area (Acres)"
          name="total_area_acres"
          type="number"
          step="0.01"
          value={formData.total_area_acres}
          onChange={handleChange}
          error={errors.total_area_acres}
          placeholder="5.5"
        />

        <Select
          label="Soil Type"
          name="soil_type"
          value={formData.soil_type}
          onChange={handleChange}
          options={SOIL_TYPES}
          placeholder="Select soil type"
        />

        <Select
          label="Water Source"
          name="water_source"
          value={formData.water_source}
          onChange={handleChange}
          options={WATER_SOURCES}
          placeholder="Select water source"
        />

        <div className="md:col-span-2 grid grid-cols-2 gap-6">
          <Input
            label="Latitude (Optional)"
            name="latitude"
            type="number"
            step="0.000001"
            value={formData.latitude}
            onChange={handleChange}
            error={errors.latitude}
            placeholder="7.8731"
            helperText="For weather data"
          />

          <Input
            label="Longitude (Optional)"
            name="longitude"
            type="number"
            step="0.000001"
            value={formData.longitude}
            onChange={handleChange}
            error={errors.longitude}
            placeholder="80.7718"
            helperText="For weather data"
          />
        </div>
      </div>

      <Textarea
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Additional information about the farm..."
        rows={3}
      />

      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={loading}
        >
          {farm ? 'Update Farm' : 'Create Farm'}
        </Button>
      </div>
    </form>
  );
};

export default FarmForm;