import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useToast } from '../hooks/use-toast';
import { petCategories } from '../data/mockData';

const CreateListingScreen = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    breed: '',
    age: '',
    gender: '',
    price: '',
    location: '',
    description: '',
    vaccinated: false,
    certified: false
  });

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    // TODO: API integration - Upload images to server
    const newImages = files.map(file => URL.createObjectURL(file));
    setImages(prev => [...prev, ...newImages].slice(0, 5)); // Max 5 images
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // TODO: API integration - Create listing endpoint
    console.log('Listing data:', { ...formData, images });
    
    toast({
      title: 'Listing Created!',
      description: 'Your pet listing is now live',
    });
    
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="mr-3"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold text-gray-900">Create Listing</h1>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-4 py-6 space-y-6">
        {/* Image Upload */}
        <div className="space-y-3">
          <Label className="text-gray-900 font-semibold">Photos</Label>
          <p className="text-sm text-gray-500">Add up to 5 photos</p>
          
          <div className="grid grid-cols-3 gap-3">
            {images.map((img, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden">
                <img src={img} alt="Upload" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            
            {images.length < 5 && (
              <label className="aspect-square border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-emerald-500 transition-colors bg-white">
                <Camera className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-xs text-gray-500">Add Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Pet Name */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-gray-900 font-semibold">Pet Name</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Golden Retriever Puppy"
            className="h-12 border-2 border-gray-200 rounded-xl"
            required
          />
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label htmlFor="category" className="text-gray-900 font-semibold">Category</Label>
          <Select
            value={formData.category}
            onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
            required
          >
            <SelectTrigger className="h-12 border-2 border-gray-200 rounded-xl">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {petCategories.filter(c => c.id !== 'all').map(category => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Breed */}
        <div className="space-y-2">
          <Label htmlFor="breed" className="text-gray-900 font-semibold">Breed</Label>
          <Input
            id="breed"
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            placeholder="e.g., Golden Retriever"
            className="h-12 border-2 border-gray-200 rounded-xl"
            required
          />
        </div>

        {/* Age & Gender */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="age" className="text-gray-900 font-semibold">Age</Label>
            <Input
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="e.g., 3 months"
              className="h-12 border-2 border-gray-200 rounded-xl"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gender" className="text-gray-900 font-semibold">Gender</Label>
            <Select
              value={formData.gender}
              onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}
              required
            >
              <SelectTrigger className="h-12 border-2 border-gray-200 rounded-xl">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Pair">Pair</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Price */}
        <div className="space-y-2">
          <Label htmlFor="price" className="text-gray-900 font-semibold">Price (₹)</Label>
          <Input
            id="price"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            placeholder="Enter price"
            className="h-12 border-2 border-gray-200 rounded-xl"
            required
          />
        </div>

        {/* Location */}
        <div className="space-y-2">
          <Label htmlFor="location" className="text-gray-900 font-semibold">Location</Label>
          <Input
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Mumbai, Maharashtra"
            className="h-12 border-2 border-gray-200 rounded-xl"
            required
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description" className="text-gray-900 font-semibold">Description</Label>
          <Textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your pet..."
            className="min-h-[120px] border-2 border-gray-200 rounded-xl resize-none"
            required
          />
        </div>

        {/* Checkboxes */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="vaccinated"
              name="vaccinated"
              checked={formData.vaccinated}
              onChange={handleChange}
              className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500"
            />
            <Label htmlFor="vaccinated" className="text-gray-700 font-normal cursor-pointer">
              Pet is vaccinated
            </Label>
          </div>
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="certified"
              name="certified"
              checked={formData.certified}
              onChange={handleChange}
              className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500"
            />
            <Label htmlFor="certified" className="text-gray-700 font-normal cursor-pointer">
              Pet has certification/papers
            </Label>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full h-12 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl text-base shadow-lg shadow-emerald-500/30 transition-all duration-200"
        >
          Create Listing
        </Button>
      </form>
    </div>
  );
};

export default CreateListingScreen;
