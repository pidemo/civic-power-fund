console.log('options.js');

const setOptions = () => {
    const wrappers = document.querySelectorAll('[data-question-atid]');

    wrappers.forEach(wrapper => {
        const questionAtid = wrapper.getAttribute('data-question-atid');
        const options = document.querySelectorAll(`[data-parent-atid="${questionAtid}"]`);

        options.forEach(option => {
            const clonedOption = option.cloneNode(true);
            wrapper.appendChild(clonedOption);
            option.parentNode.removeChild(option);
        });
    });
};

setOptions();