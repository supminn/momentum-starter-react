import React from 'react';

import { Avatar, Text, Button, Chip, ToggleTip, Card, Link, Accordion, Icon, Badge, Slider } from '@momentum-design/components/react';
import './homepage.css';

const HomePage: React.FC = () => {
    return (
        <div className="home-page-wrapper">
            <div className="home-page-header">
                <div className="home-page-left-section">
                    <Avatar size={64} iconName='placeholder-regular'></Avatar>
                </div>
                <div className="home-page-middle-section">
                    <div className="home-page-middle-section-first-line">
                        <Text type="heading-midsize-bold" tagname='span'>Page title</Text>
                        <Button id="info-icon-button" variant="tertiary" size={20} prefixIcon="info-badge-filled" aria-label="info icon button"></Button>
                        <ToggleTip triggerID='info-icon-button' placement='bottom'>
                            This is a description about the page title.
                        </ToggleTip>
                        {/* TODO: make this a static chip without interaction */}
                        <Chip label='Label'></Chip>
                    </div>
                    <div className="home-page-middle-section-second-line">
                        <Text type="body-midsize-medium" tagname='span'>Description</Text>
                    </div>
                </div>
            </div>
            <div className='components-wrapper'>
            <Card
    variant="border"
    orientation="vertical"
    cardTitle="Card Component"
    subtitle="with some subtitle text"
    iconName="placeholder-bold"
    titleTagName="span"
    subtitleTagName="span"
    ><Text slot="body" tagname="span"
      >The card component allows users to organize information in a structured and tangible format that is visually appealing. Supports two orientations (vertical and horizontal) and three visual variants (border, ghost, and promotional).</Text>
    <Link slot="footer-link" iconName="pop-out-bold" href="#">Learn more</Link>
    <Button slot="footer-button-primary">Primary action</Button></Card>
    <Accordion
    expanded
    headerText="Heading"
    prefixIcon="placeholder-regular"
    openButtonAriaLabel="Open accordion"
    closeButtonAriaLabel="Close accordion"
    size="small"
    variant="default"
  >
    <Chip slot="leading-controls" label="Label"></Chip>
    <Icon slot="trailing-controls" name="placeholder-bold"></Icon>
    <Icon slot="trailing-controls" name="placeholder-bold"></Icon>
    <Chip slot="trailing-controls" label="Label"></Chip>
    <Badge slot="trailing-controls" type="counter" counter={911}></Badge>
    Loreum impusm sit amet, consectetur adipiscing elit, sed do eiusmod tempor
    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
    nostrud exercitation ullamco laboris nisi ut aliqui p ex ea commodo
    consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
    cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
    non proident, sunt in culpa qui officia deserunt mollit anim id est
    laborum.<Button style={{ marginTop: '0.75rem' }}>Continue</Button>
  </Accordion>
  <Slider
  value={50}
  leadingIcon="placeholder-bold"
  trailingIcon="placeholder-bold"
  label="Volume"
  labelStart="Min"
  labelEnd="Max"
></Slider>
</div>
        </div>
    );
};

export default HomePage;