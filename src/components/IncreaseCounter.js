import { Component } from 'react';
import { bindActionCreators } from 'redux';
import { increaseCounter } from '../redux/actions/CounterActions';
import { connect } from 'react-redux';

class IncreaseCounter extends Component {
    render() {
        return (
            <div>
                <button onClick={() => this.props.actions.increaseCounter()}>1 arttır</button>
            </div>
        );
    }
}

function mapDispatchToProps(dispatch) {
    return {
        actions: bindActionCreators({ increaseCounter }, dispatch)
    };
}

export default connect(null, mapDispatchToProps)(IncreaseCounter);