import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface LinkedCardProps {
  to: string;
  children: ReactNode;
}

export const LinkedCard = ({ to, children }: LinkedCardProps) => (
  <Link to={to} className="card">
    {children}
  </Link>
);