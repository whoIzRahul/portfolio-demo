'use client';
import { StoreProvider } from '@/providers';
import { CustomThemeProvider } from '@/providers';

export const RootProvider = ({
  children,
  
}: {
  children: React.ReactNode;
  
}) => {
  return (
    <StoreProvider>
      <CustomThemeProvider>
        {children}
      </CustomThemeProvider>
    </StoreProvider>
  );
};
