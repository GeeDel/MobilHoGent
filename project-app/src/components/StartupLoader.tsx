// src/components/StartupLoader.tsx
import React, { useEffect } from 'react';
import { useAppDispatch } from '../hooks/reduxHooks';
import { setDishes } from '../store/dishes/slice';
import { mockDishes } from '../../api/dishes.mock';

const StartupLoader = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setDishes(mockDishes));
  }, [dispatch]);

  return null;
};

export default StartupLoader;
