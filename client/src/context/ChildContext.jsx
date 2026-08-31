import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';
import api from '../services/api';

export const ChildContext = createContext();

export const ChildProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [childrenList, setChildrenList] = useState([]);
  const [activeChild, setActiveChild] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchChildren = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await api.get('/children');
      if (res.data.success) {
        setChildrenList(res.data.data);

        // Check if active child stored in localStorage
        const savedChildId = localStorage.getItem('tessa_active_child');
        if (savedChildId) {
          const found = res.data.data.find((c) => c.id === parseInt(savedChildId, 10));
          if (found) {
            setActiveChild(found);
          } else if (res.data.data.length > 0) {
            setActiveChild(res.data.data[0]);
          }
        } else if (res.data.data.length > 0) {
          setActiveChild(res.data.data[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch children profiles:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) {
      fetchChildren();
    } else {
      setChildrenList([]);
      setActiveChild(null);
    }
  }, [user]);

  const selectActiveChild = (child) => {
    setActiveChild(child);
    localStorage.setItem('tessa_active_child', child.id);
  };

  const createChild = async (childData) => {
    const res = await api.post('/children', childData);
    if (res.data.success) {
      await fetchChildren();
      selectActiveChild(res.data.data);
      return res.data.data;
    }
  };

  return (
    <ChildContext.Provider
      value={{
        childrenList,
        activeChild,
        selectActiveChild,
        createChild,
        fetchChildren,
        loading,
      }}
    >
      {children}
    </ChildContext.Provider>
  );
};
