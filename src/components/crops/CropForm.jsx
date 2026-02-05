import React, { useState, useEffect } from 'react';
import { GiWheat } from 'react-icons/gi';
import { FiCalendar } from 'react-icons/fi';
import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import Button from '../common/Button';
import { CROP_TYPES, CROP_VARIETIES, CROP_STATUS } from '../../utils/constants';
import useFarms from '../../hooks/useFarms';

const CropForm = ({ crop, onSubmit, onCancel, loading }) => {
  const { farms, fetchFarms } = useFarms(false);
  
  const [formData, setFormData] = useState({
    farm_id: '',
    crop_name: '',
    crop_type: '',
    variety: '',
    planted_area_acres: '',
    season_name: '',
    season_start_date: '',
    season_end_date: '',
    expected_yield_kg: '',
    status: 'active',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [availableVarieties, setAvailableVarieties] = useState([]);

  useEffect(() => {
    fetchFarms();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (crop) {
      setFormData({
        farm_id: crop.farm_id || '',
        crop_name: crop.crop_name || '',
        crop_type: crop.crop_type || '',
        variety: crop.variety || '',
        planted_area_acres: crop.planted_area_acres || '',
        season_name: crop.season_name || '',
        season_start_date: crop.season_start_date || '',
        season_end_date: crop.season_end_date || '',
        expected_yield_kg: crop.expected_yield_kg || '',
        status: crop.status || 'active',
        notes: crop.notes || '',
      });
    }
  }, [crop]);

  // Update varieties when crop type changes
  useEffect(() => {
    if (formData.crop_type && CROP_VARIETIES[formData.crop_type]) {
      setAvailableVarieties(
        CROP_VARIETIES[formData.crop_type].map(v => ({ value: v, label: v }))
      );
    } else {
      setAvailableVarieties([]);
    }
  }, [formData.crop_type]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear variety if crop type changes
    if (name === 'crop_type') {
      setFormData(prev => ({ ...prev, variety: '' }));
    }
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.farm_id) {
      newErrors.farm_id = 'Farm is required';
    }

    if (!formData.crop_name.trim()) {
      newErrors.crop_name = 'Crop name is required';
    }

    if (!formData.season_start_date) {
      newErrors.season_start_date = 'Start date is required';
    }

    if (formData.season_end_date && formData.season_start_date) {
      if (new Date(formData.season_end_date) < new Date(formData.season_start_date)) {
        newErrors.season_end_date = 'End date must be after start date';
      }
    }

    if (formData.planted_area_acres && isNaN(formData.planted_area_acres)) {
      newErrors.planted_area_acres = 'Must be a valid number';
    }

    if (formData.expected_yield_kg && isNaN(formData.expected_yield_kg)) {
      newErrors.expected_yield_kg = 'Must be a valid number';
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
      planted_area_acres: formData.planted_area_acres ? parseFloat(formData.planted_area_acres) : null,
      expected_yield_kg: formData.expected_yield_kg ? parseFloat(formData.expected_yield_kg) : null,
    };

    onSubmit(submitData);
  };

  const farmOptions = farms.map(farm => ({
    value: farm.id,
    label: farm.name
  }));

  const statusOptions = Object.entries(CROP_STATUS).map(([key, value]) => ({
    value,
    label: key.charAt(0) + key.slice(1).toLowerCase().replace('_', ' ')
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          label="Farm"
          name="farm_id"
          value={formData.farm_id}
          onChange={handleChange}
          options={farmOptions}
          placeholder="Select farm"
          error={errors.farm_id}
          required
        />

        <Input
          label="Crop Name"
          name="crop_name"
          value={formData.crop_name}
          onChange={handleChange}
          error={errors.crop_name}
          placeholder="Rice, Tomato, etc."
          icon={GiWheat}
          required
        />

        <Select
          label="Crop Type"
          name="crop_type"
          value={formData.crop_type}
          onChange={handleChange}
          options={CROP_TYPES}
          placeholder="Select crop type"
        />

        {availableVarieties.length > 0 && (
          <Select
            label="Variety"
            name="variety"
            value={formData.variety}
            onChange={handleChange}
            options={availableVarieties}
            placeholder="Select variety"
          />
        )}

        {availableVarieties.length === 0 && (
          <Input
            label="Variety"
            name="variety"
            value={formData.variety}
            onChange={handleChange}
            placeholder="Enter variety"
          />
        )}

        <Input
          label="Planted Area (Acres)"
          name="planted_area_acres"
          type="number"
          step="0.01"
          value={formData.planted_area_acres}
          onChange={handleChange}
          error={errors.planted_area_acres}
          placeholder="2.5"
        />

        <Input
          label="Season Name"
          name="season_name"
          value={formData.season_name}
          onChange={handleChange}
          placeholder="Maha 2024, Yala 2025, etc."
          helperText="e.g., Maha 2024, Season 1 2025"
        />

        <Input
          label="Season Start Date"
          name="season_start_date"
          type="date"
          value={formData.season_start_date}
          onChange={handleChange}
          error={errors.season_start_date}
          icon={FiCalendar}
          required
        />

        <Input
          label="Season End Date"
          name="season_end_date"
          type="date"
          value={formData.season_end_date}
          onChange={handleChange}
          error={errors.season_end_date}
          icon={FiCalendar}
          helperText="Expected harvest date"
        />

        <Input
          label="Expected Yield (kg)"
          name="expected_yield_kg"
          type="number"
          step="0.01"
          value={formData.expected_yield_kg}
          onChange={handleChange}
          error={errors.expected_yield_kg}
          placeholder="5000"
        />

        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={statusOptions}
        />
      </div>

      <Textarea
        label="Notes"
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Additional information about this crop..."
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
          {crop ? 'Update Crop' : 'Create Crop'}
        </Button>
      </div>
    </form>
  );
};

export default CropForm;