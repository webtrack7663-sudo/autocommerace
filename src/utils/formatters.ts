export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

export const formatMileage = (mileage: number | undefined): string => {
  if (!mileage) return 'N/A';
  return new Intl.NumberFormat('en-US').format(mileage) + ' miles';
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US');
};

export const getVehicleTitle = (vehicle: any): string => {
  return `${vehicle.year} ${vehicle.make} ${vehicle.model}${vehicle.trim ? ' ' + vehicle.trim : ''}`;
};
