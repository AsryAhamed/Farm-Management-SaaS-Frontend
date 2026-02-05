import React, { useState, useEffect } from 'react';
import { FiCalendar, FiTrendingUp, FiDollarSign } from 'react-icons/fi';
import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import Button from '../common/Button';
import { QUALITY_GRADES } from '../../utils/constants';
import useFarms from '../../hooks/useFarms';
import useCrops from '../../hooks/useCrops';

const YieldForm = ({ yieldData, onSubmit, onCancel, loading }) => {
  const { farms, fetchFarms } = useFarms(false);
  const { crops, fetchCrops } = useCrops(false);
  
  const [formData, setFormData] = useState({
    farm_id: '',
    crop_id: '',
    harvest_date: new Date().toISOString().split('T')[0],
    actual_yield_kg: '',
    quality_grade: '',
    sold_quantity_kg: '',
    price_per_kg_lkr: '',
    total_revenue_lkr: '',
    buyer_name: '',
    storage_location: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [filteredCrops, setFilteredCrops] = useState([]);
  const [expectedYield, setExpectedYield] = useState(null);

  useEffect(() => {
    fetchFarms();
    fetchCrops();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (yieldData) {
      setFormData({
        farm_id: yieldData.farm_id || '',
        crop_id: yieldData.crop_id || '',
        harvest_date: yieldData.harvest_date || new Date().toISOString().split('T')[0],
        actual_yield_kg: yieldData.actual_yield_kg || '',
        quality_grade: yieldData.quality_grade || '',
        sold_quantity_kg: yieldData.sold_quantity_kg || '',
        price_per_kg_lkr: yieldData.price_per_kg_lkr || '',
        total_revenue_lkr: yieldData.total_revenue_lkr || '',
        buyer_name: yieldData.buyer_name || '',
        storage_location: yieldData.storage_location || '',
        notes: yieldData.notes || '',
      });
    }
  }, [yieldData]);

  // Filter crops by selected farm
  useEffect(() => {
    if (formData.farm_id) {
      const farmCrops = crops.filter(crop => crop.farm_id === formData.farm_id);
      setFilteredCrops(farmCrops);
    } else {
      setFilteredCrops(crops);
    }
  }, [formData.farm_id, crops]);

  // Get expected yield when crop is selected
  useEffect(() => {
    if (formData.crop_id) {
      const selectedCrop = crops.find(c => c.id === formData.crop_id);
      if (selectedCrop) {
        setExpectedYield(selectedCrop.expected_yield_kg);
      }
    } else {
      setExpectedYield(null);
    }
  }, [formData.crop_id, crops]);

  // Auto-calculate total revenue
  useEffect(() => {
    if (formData.sold_quantity_kg && formData.price_per_kg_lkr) {
      const revenue = parseFloat(formData.sold_quantity_kg) * parseFloat(formData.price_per_kg_lkr);
      if (!isNaN(revenue)) {
        setFormData(prev => ({ 
          ...prev, 
          total_revenue_lkr: revenue.toFixed(2) 
        }));
      }
    }
  }, [formData.sold_quantity_kg, formData.price_per_kg_lkr]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear crop if farm changes
    if (name === 'farm_id') {
      setFormData(prev => ({ ...prev, crop_id: '' }));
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

    if (!formData.harvest_date) {
      newErrors.harvest_date = 'Harvest date is required';
    }

    if (!formData.actual_yield_kg || isNaN(formData.actual_yield_kg) || parseFloat(formData.actual_yield_kg) <= 0) {
      newErrors.actual_yield_kg = 'Valid actual yield is required';
    }

    if (formData.sold_quantity_kg) {
      if (isNaN(formData.sold_quantity_kg) || parseFloat(formData.sold_quantity_kg) < 0) {
        newErrors.sold_quantity_kg = 'Must be a valid number';
      }
      if (parseFloat(formData.sold_quantity_kg) > parseFloat(formData.actual_yield_kg)) {
        newErrors.sold_quantity_kg = 'Cannot exceed actual yield';
      }
    }

    if (formData.price_per_kg_lkr && (isNaN(formData.price_per_kg_lkr) || parseFloat(formData.price_per_kg_lkr) < 0)) {
      newErrors.price_per_kg_lkr = 'Must be a valid number';
    }

    if (formData.total_revenue_lkr && (isNaN(formData.total_revenue_lkr) || parseFloat(formData.total_revenue_lkr) < 0)) {
      newErrors.total_revenue_lkr = 'Must be a valid number';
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
      actual_yield_kg: parseFloat(formData.actual_yield_kg),
      sold_quantity_kg: formData.sold_quantity_kg ? parseFloat(formData.sold_quantity_kg) : null,
      price_per_kg_lkr: formData.price_per_kg_lkr ? parseFloat(formData.price_per_kg_lkr) : null,
      total_revenue_lkr: formData.total_revenue_lkr ? parseFloat(formData.total_revenue_lkr) : null,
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

  // Calculate variance if we have both expected and actual yield
  const variance = expectedYield && formData.actual_yield_kg 
    ? ((parseFloat(formData.actual_yield_kg) - expectedYield) / expectedYield * 100).toFixed(2)
    : null;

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

        <Input
          label="Harvest Date"
          name="harvest_date"
          type="date"
          value={formData.harvest_date}
          onChange={handleChange}
          error={errors.harvest_date}
          icon={FiCalendar}
          required
        />

        <Select
          label="Quality Grade"
          name="quality_grade"
          value={formData.quality_grade}
          onChange={handleChange}
          options={QUALITY_GRADES}
          placeholder="Select quality grade"
        />

        <div className="md:col-span-2 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-blue-900 mb-3 flex items-center">
            <FiTrendingUp className="mr-2" />
            Yield Information
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {expectedYield && (
              <div className="text-sm">
                <span className="text-blue-700">Expected Yield:</span>
                <span className="font-semibold text-blue-900 ml-2">
                  {expectedYield.toLocaleString()} kg
                </span>
              </div>
            )}

            <Input
              label="Actual Yield (kg)"
              name="actual_yield_kg"
              type="number"
              step="0.01"
              value={formData.actual_yield_kg}
              onChange={handleChange}
              error={errors.actual_yield_kg}
              placeholder="5000"
              icon={FiTrendingUp}
              required
            />

            {variance !== null && (
              <div className="md:col-span-2 text-sm">
                <span className="text-blue-700">Variance:</span>
                <span className={`font-semibold ml-2 ${
                  parseFloat(variance) >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {variance > 0 ? '+' : ''}{variance}%
                  {parseFloat(variance) >= 0 ? ' (Above expected)' : ' (Below expected)'}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-2 bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-green-900 mb-3 flex items-center">
            <FiDollarSign className="mr-2" />
            Sales Information
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Sold Quantity (kg)"
              name="sold_quantity_kg"
              type="number"
              step="0.01"
              value={formData.sold_quantity_kg}
              onChange={handleChange}
              error={errors.sold_quantity_kg}
              placeholder="4500"
              helperText="Leave blank if not sold yet"
            />

            <Input
              label="Price per kg (LKR)"
              name="price_per_kg_lkr"
              type="number"
              step="0.01"
              value={formData.price_per_kg_lkr}
              onChange={handleChange}
              error={errors.price_per_kg_lkr}
              placeholder="85.00"
            />

            <Input
              label="Total Revenue (LKR)"
              name="total_revenue_lkr"
              type="number"
              step="0.01"
              value={formData.total_revenue_lkr}
              onChange={handleChange}
              error={errors.total_revenue_lkr}
              placeholder="Auto-calculated"
              helperText="Auto-calculated from above"
            />
          </div>
        </div>

        <Input
          label="Buyer Name"
          name="buyer_name"
          value={formData.buyer_name}
          onChange={handleChange}
          placeholder="Rice Mill Anuradhapura"
        />

        <Input
          label="Storage Location"
          name="storage_location"
          value={formData.storage_location}
          onChange={handleChange}
          placeholder="Main warehouse"
        />
      </div>

      <Textarea
        label="Additional Notes"
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Any additional information about the harvest..."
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
          {yieldData ? 'Update Yield' : 'Record Yield'}
        </Button>
      </div>
    </form>
  );
};

export default YieldForm;