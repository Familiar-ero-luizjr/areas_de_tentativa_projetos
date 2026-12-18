Object.assign(exports,require('./availability'),require('./courses'),require('./office'),require('./professionals'),require('./requests'));
const {unavailable}=require('./shared');
exports.checkout=unavailable;
exports.accessCourse=unavailable;
exports.invite=unavailable;
