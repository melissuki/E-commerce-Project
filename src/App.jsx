import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Header from './layout/Header';
import PageContent from './layout/PageContent';
import Footer from './layout/Footer';
import HomePage from './layout/HomePage';
import { useState } from 'react';

function App() {

  return (
    <div className='flex flex-col min-h-screen'>
      <Router>
        <Header />

        <PageContent>
          <Switch>
            <Route exact path="/" component={HomePage} />
          </Switch>
        </PageContent>
        <Footer />
      </Router>
    </div>
  )
}

export default App
