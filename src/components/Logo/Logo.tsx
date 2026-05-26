import React from 'react';
import Row from '../Row';
import Heading from '../Heading';

export interface LogoProps {
}

const Logo: React.FC<LogoProps> = () => {
  return (
    <Row type="horizontal" className="text-text-primary">
        <Heading as="h2">kushii</Heading>
        <span className="text-text-lightGreen text-3xl font-extrabold">.</span>
      </Row>
  );
};

export default Logo;
