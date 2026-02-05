import React, { useState, useEffect } from 'react';
import { FiCalendar, FiAlertCircle } from 'react-icons/fi';
import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import Button from '../common/Button';
import { ACTIVITY_TYPES, ACTIVITY_STATUS, ACTIVITY_PRIORITY } from '../../utils/constants';
import useFarms from '../../hooks/useFarms';
import useCrops from '../../hooks/useCrops';

const ActivityForm = ({ activity, onSubmit, onCancel, loading }) => {
  const { farms, fetchFarms } = useFarms(false);
  const { crops, fetchCrops } = useCrops(false);
  
  const [formData, setFormData] = useState({
    farm_id: '',
    crop_id: '',
    activity_type: '',
    title: '',
    description: '',
    scheduled_date: new Date().toISOString().split('T')[0],
    status: 'pending',
    priority: 'medium',
    reminder_enabled: true,
    reminder_days_before: 1,
    assigned_to: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [filteredCrops, setFilteredCrops] = useState([]);

  useEffect(() => {
    fetchFarms();
    fetchCrops();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (activity) {
      setFormData({
        farm_id: activity.farm_id || '',
        crop_id: activity.crop_id || '',
        activity_type: activity.activity_type || '',
        title: activity.title || '',
        description: activity.description || '',
        scheduled_date: activity.scheduled_date || new Date().toISOString().split('T')[0],
        status: activity.status || 'pending',
        priority: activity.priority || 'medium',
        reminder_enabled: activity.reminder_enabled !== undefined ? activity.reminder_enabled : true,
        reminder_days_before: activity.reminder_days_before || 1,
        assigned_to: activity.assigned_to || '',
        notes: activity.notes || '',
      });
    }
  }, [activity]);

  // Filter crops by selected farm
  useEffect(() => {
    if (formData.farm_id) {
      const farmCrops = crops.filter(crop => crop.farm_id === formData.farm_id);
      setFilteredCrops(farmCrops);
    } else {
      setFilteredCrops(crops);
    }
  }, [formData.farm_id, crops]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({ ...prev, [name]: newValue }));
    
    // Clear crop if farm changes
    if (name === 'farm_id') {
      setFormData(prev => ({ ...prev, crop_id: '' }));
    }
    
    // Auto-generate title based on activity type
    if (name === 'activity_type' && !formData.title) {
      const activityType = ACTIVITY_TYPES.find(t => t.value === value);
      if (activityType) {
        setFormData(prev => ({ ...prev, title: activityType.label }));
      }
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

    if (!formData.crop_id) {
      newErrors.crop_id = 'Crop is required';
    }

    if (!formData.activity_type) {
      newErrors.activity_type = 'Activity type is required';
    }

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.scheduled_date) {
      newErrors.scheduled_date = 'Scheduled date is required';
    }

    if (formData.reminder_days_before && (isNaN(formData.reminder_days_before) || parseInt(formData.reminder_days_before) < 0)) {
      newErrors.reminder_days_before = 'Must be a valid number';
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

    // Convert reminder days to integer
    const submitData = {
      ...formData,
      reminder_days_before: formData.reminder_days_before ? parseInt(formData.reminder_days_before) : 1,
    };

    onSubmit(submitData);
  };

  const farmOptions = farms.map(farm => ({
    value: farm.id,
    label: farm.name
  }));

  const cropOptions = filteredCrops.map(crop => ({
    value: crop.id,
    label: `${crop.crop_name} - ${crop.season_name || 'No season'}`
  }));

  const statusOptions = Object.entries(ACTIVITY_STATUS).map(([key, value]) => ({
    value,
    label: key.charAt(0) + key.slice(1).toLowerCase().replace('_', ' ')
  }));

  const priorityOptions = Object.entries(ACTIVITY_PRIORITY).map(([key, value]) => ({
    value,
    label: key.charAt(0) + key.slice(1).toLowerCase()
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

        <Select
          label="Crop"
          name="crop_id"
          value={formData.crop_id}
          onChange={handleChange}
          options={cropOptions}
          placeholder="Select crop"
          error={errors.crop_id}
          required
          helperText={formData.farm_id ? '' : 'Select a farm first'}
        />

        <Select
          label="Activity Type"
          name="activity_type"
          value={formData.activity_type}
          onChange={handleChange}
          options={ACTIVITY_TYPES}
          placeholder="Select type"
          error={errors.activity_type}
          required
        />

        <Input
          label="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
          placeholder="Activity title"
          required
        />

        <Input
          label="Scheduled Date"
          name="scheduled_date"
          type="date"
          value={formData.scheduled_date}
          onChange={handleChange}
          error={errors.scheduled_date}
          icon={FiCalendar}
          required
        />

        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={statusOptions}
        />

        <Select
          label="Priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          options={priorityOptions}
        />

        <Input
          label="Assigned To"
          name="assigned_to"
          value={formData.assigned_to}
          onChange={handleChange}
          placeholder="Worker or person responsible"
        />
      </div>

      <Textarea
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Detailed description of the activity..."
        rows={3}
      />

      {/* Reminder Settings */}
      <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
        <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
          <FiAlertCircle className="mr-2" />
          Reminder Settings
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="reminder_enabled"
              name="reminder_enabled"
              checked={formData.reminder_enabled}
              onChange={handleChange}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="reminder_enabled" className="ml-2 text-sm text-gray-700">
              Enable reminder
            </label>
          </div>

          {formData.reminder_enabled && (
            <Input
              label="Remind me (days before)"
              name="reminder_days_before"
              type="number"
              min="0"
              value={formData.reminder_days_before}
              onChange={handleChange}
              error={errors.reminder_days_before}
              placeholder="1"
            />
          )}
        </div>
      </div>

      <Textarea
        label="Additional Notes"
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Any additional information..."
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
          {activity ? 'Update Activity' : 'Create Activity'}
        </Button>
      </div>
    </form>
  );
};

export default ActivityForm;