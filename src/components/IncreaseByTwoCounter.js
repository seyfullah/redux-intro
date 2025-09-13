import { Component } from 'react';
import { bindActionCreators } from 'redux';
import { increaseByTwoCounter } from '../redux/actions/CounterActions';
import { connect } from 'react-redux';

class IncreaseByTwoCounter extends Component {
    render() {
        return (
            <div>
                <button onClick={() => this.props.actions.increaseByTwoCounter()}>2 arttır</button>
            </div>
        );
    }
}

function mapDispatchToProps(dispatch) {
    return {
        actions: bindActionCreators({ increaseByTwoCounter }, dispatch)
    };
}

export default connect(null, mapDispatchToProps)(IncreaseByTwoCounter);