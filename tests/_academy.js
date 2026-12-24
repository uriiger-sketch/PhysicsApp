// The Academy's written lessons, for the tests that walk every lesson.
//
// The Bagrut course is five lists (MECH_CHAPTERS … MAG_CHAPTERS) in which every
// section is written. The Academy is one catalogue (ACADEMY: courses of
// chapters of lessons) in which a lesson is open when it is written -- when
// CONTENT has its key -- and the rest are still to come. A test that walks the
// five lists walks the Academy's written lessons too by adding what this gives
// it:
//
//   const academy = require('./_academy.js');
//   await academy(p);          a page or a browser context, before the app is opened in it
//
// and then, in the page:
//
//   __acad()                   the chapters of every course, in the shape of the
//                              Bagrut lists ({id, title, sections}), each with
//                              its written lessons only; a chapter with none is
//                              left out. Nothing written: []
//   __acad('math-methods')     one course's ('academy': every course's)
//   __acadCourses()            [[course id, its chapters], …], the courses
//                              with a written lesson
//
// A subject argument (check_pace, check_missions, check_flow, check_readable)
// is therefore `academy` or a course's id.
//
// What is different about a lesson here, and what a walk has to mind:
//  • it has the stages it was given: the theory always; a simulation, a quiz,
//    a guided problem where its idea calls for one (_stages(CONTENT[key])).
//    Asked for a stage a lesson lacks, the page shows its first one, so a walk
//    that sets state.tab looks first: the canvas of a theory animation is not
//    a simulation;
//  • its guided problem waits for the quiz only where there is a quiz;
//  • its subject is its course (_subjectOf(chapter id)). With state.subject,
//    .chapter and .section set, render() shows it whatever ACADEMY_SHOW says;
//    a learner reaches it with openLesson(chapter, section).
// The lessons are read from the catalogue and from CONTENT, not through the
// app's own _lessons(): a lesson the app lost would still be walked here.
const INIT = () => {
  window.__acadCourses = () => ACADEMY.map(a => [a.id, a.chapters
    .map(c => Object.assign({}, c, { sections: c.sections.filter(s => Object.prototype.hasOwnProperty.call(CONTENT, c.id + '.' + s.id)) }))
    .filter(c => c.sections.length)]).filter(x => x[1].length);
  window.__acad = course => [].concat(...window.__acadCourses().filter(x => !course || course === 'academy' || x[0] === course).map(x => x[1]));
};
module.exports = target => target.addInitScript(INIT);
