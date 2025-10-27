import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved user data on mount
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data - in real app, this would come from your backend
      const mockUser = {
        id: 1,
        email,
        name: email.split('@')[0],
        avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=0D9488&color=fff`,
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (name, email, password) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Assign submarine images based on submarine types/categories
      const submarineTypeImages = {
        professional: 'src/assets/image 1.jpg',    // Deep Explorer Pro
        recreational: 'src/assets/image 2.jpeg',   // Recreational Cruiser
        research: 'src/assets/image 3.jpg',        // Research Vessel
        commercial: 'src/assets/image 4.jpg',      // Tourist Submarine
        military: 'src/assets/image 5.jpg',        // Military Grade
        personal: 'src/assets/image 6.jpeg',       // Personal Explorer
        default: 'src/assets/image 7.jpeg'         // Default submarine
      };

      // Randomly assign a submarine type for fun user experience
      const submarineTypes = Object.keys(submarineTypeImages);
      const randomType = submarineTypes[Math.floor(Math.random() * submarineTypes.length)];

      const mockUser = {
        id: Date.now(),
        email,
        name,
        avatar: submarineTypeImages[randomType],
        submarineType: randomType
      };

      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 