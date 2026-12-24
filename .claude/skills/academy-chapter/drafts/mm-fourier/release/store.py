# the store texts for the whole course, eight chapters, thirty-eight lessons:  store.py <copy at v28.67>
import sys
R=sys.argv[1].rstrip('/')+'/mobile-app/store/'
def edit(f,pairs):
    s=open(R+f,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a); s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
edit('listing.md',[
 ('of which seven chapters\nare open (Mathematical methods, chapters 1 to 7: thirty-three lessons)','of which the first\nis open whole (Mathematical methods, eight chapters: thirty-eight lessons)'),
 ('שבעת הפרקים הראשונים של הקורס כלים מתמטיים פתוחים','הקורס כלים מתמטיים פתוח כולו, שמונה פרקים'),
 ('הילוך מקרי והתפלגות גאוס; ו״אלגברה ליניארית״: מטריצות, דטרמיננטה, בסיס אורתונורמלי, ערכים עצמיים ולכסון.','הילוך מקרי והתפלגות גאוס; ״אלגברה ליניארית״: מטריצות, דטרמיננטה, ערכים עצמיים ולכסון; ו״טור פורייה והתמרת פורייה״: צליל כסכום סינוסים, ספקטרום, משפט רוחב הפס והדלתא של דיראק.'),
 ('ושש מעבדות העשרה — ושבעת הפרקים הראשונים של האקדמיה','ושש מעבדות העשרה — והקורס הראשון של האקדמיה, כלים מתמטיים'),
 ('The first seven chapters of Mathematical methods are open, thirty-three lessons','The first course, Mathematical methods, is open whole: eight chapters, thirty-eight lessons'),
 ('the random walk, the Gaussian distribution; and "Linear algebra": matrices, the determinant, eigenvalues, diagonalization.','the random walk, the Gaussian distribution; "Linear algebra": matrices, eigenvalues, diagonalization; and "Fourier series and transform": a tone as a sum of sines, the spectrum, the Dirac delta.'),
 ('"Vectors, fields, and the gradient": spherical coordinates, partial derivatives, the line integral;','"Vectors, fields, and the gradient": partial derivatives, the line integral;'),   # the field's limit is 4,000 characters
 ("decay, Euler's method, the oscillator, resonance;","decay, the oscillator, resonance;"),
 ('and the first seven chapters of the Academy, on iPhone','and the first course of the Academy, Mathematical methods, on iPhone'),
])
edit('answers.md',[
 ('and the first seven chapters of the Academy, its university-level track','and the first course of the Academy, its university-level track'),
 ('Its first seven chapters are open (Mathematical methods > Chapter 1','Its first course is open whole (Mathematical methods > Chapter 1'),
 ('Chapter 6: Probability and distributions, and Chapter 7: Linear algebra; thirty-three lessons)','Chapter 6: Probability and distributions, Chapter 7: Linear algebra, and Chapter 8: Fourier series and transform; thirty-eight lessons)'),
 ('ושבעת הפרקים הראשונים של האקדמיה, המסלול לתואר ראשון','והקורס הראשון של האקדמיה, המסלול לתואר ראשון'),
])
print('store texts done')
