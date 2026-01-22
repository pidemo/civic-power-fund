console.log('options.js');

// function to nest options inside their parent question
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

// function to clean up the CMS by removing invisible elements
const cleanCMS = () => {
    document.querySelectorAll('.w-condition-invisible').forEach(element => {
        element.remove();
    });
};

setOptions();
cleanCMS();