import React, { createContext, useContext, useState } from 'react';
import { Tour } from '../types';

interface BookingContextType {
  isBookingOpen: boolean;
  selectedTour: Tour | null;
  openBooking: (tour?: Tour | null) => void;
  closeBooking: () => void;
  selectedTourForDetails: Tour | null;
  openTourDetails: (tour: Tour) => void;
  closeTourDetails: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [selectedTourForDetails, setSelectedTourForDetails] = useState<Tour | null>(null);

  const openBooking = (tour?: Tour | null) => {
    if (tour) {
      setSelectedTour(tour);
    }
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
  };

  const openTourDetails = (tour: Tour) => {
    setSelectedTourForDetails(tour);
  };

  const closeTourDetails = () => {
    setSelectedTourForDetails(null);
  };

  return (
    <BookingContext.Provider
      value={{
        isBookingOpen,
        selectedTour,
        openBooking,
        closeBooking,
        selectedTourForDetails,
        openTourDetails,
        closeTourDetails,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
