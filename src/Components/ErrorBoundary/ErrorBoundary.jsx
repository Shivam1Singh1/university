import { Component } from 'react';
import PropTypes from 'prop-types';
import './ErrorBoundary.css';

// Error boundaries must be class components; React has no hook equivalent.
class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        // Replace with a real reporting service when one is available.
        console.error('Unhandled render error:', error, info?.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-boundary" role="alert">
                    <h1>Something went wrong</h1>
                    <p>The page failed to load. Please refresh to try again.</p>
                    <button
                        type="button"
                        className="btn dark-btn"
                        onClick={() => window.location.reload()}
                    >
                        Reload page
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

ErrorBoundary.propTypes = {
    children: PropTypes.node,
};

export default ErrorBoundary;
