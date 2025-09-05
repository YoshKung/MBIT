// Script to handle MBTI quiz logic and result display

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('mbtiForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Collect answers from the form
    const formData = new FormData(form);
    const responses = {};
    for (let [name, value] of formData.entries()) {
      responses[name] = value;
    }

    // Initialize counters for each dichotomy
    let E = 0, I = 0, S = 0, N = 0, T = 0, F = 0, J = 0, P = 0;
    // Questions mapping: assign each answer to the appropriate counter
    const mapping = {
      q1: {E: 'E', I: 'I'},
      q2: {E: 'E', I: 'I'},
      q3: {E: 'E', I: 'I'},
      q4: {S: 'S', N: 'N'},
      q5: {S: 'S', N: 'N'},
      q6: {S: 'S', N: 'N'},
      q7: {T: 'T', F: 'F'},
      q8: {T: 'T', F: 'F'},
      q9: {T: 'T', F: 'F'},
      q10: {J: 'J', P: 'P'},
      q11: {J: 'J', P: 'P'},
      q12: {J: 'J', P: 'P'}
    };

    // Tally responses
    Object.keys(mapping).forEach(q => {
      const answer = responses[q];
      if (!answer) return;
      if (answer === mapping[q].E) E++;
      if (answer === mapping[q].I) I++;
      if (answer === mapping[q].S) S++;
      if (answer === mapping[q].N) N++;
      if (answer === mapping[q].T) T++;
      if (answer === mapping[q].F) F++;
      if (answer === mapping[q].J) J++;
      if (answer === mapping[q].P) P++;
    });

    // Determine each letter of the type
    const typeLetters = [];
    typeLetters.push(E >= I ? 'E' : 'I');
    typeLetters.push(S >= N ? 'S' : 'N');
    typeLetters.push(T >= F ? 'T' : 'F');
    typeLetters.push(J >= P ? 'J' : 'P');
    const mbtiType = typeLetters.join('');

    // Descriptions for each type (Thai)
    const descriptions = {
      'INTJ': 'นักวางแผนที่จินตนาการกว้างและมีกลยุทธ์ มีแผนรองรับทุกอย่าง.',
      'INTP': 'ผู้คิดค้นนวัตกรรมผู้กระหายความรู้ไม่สิ้นสุด.',
      'ENTJ': 'ผู้นำที่กล้าแข็ง จินตนาการสูง และมุ่งมั่น หาทางออกได้เสมอหรือสร้างขึ้นเอง.',
      'ENTP': 'ผู้ช่างคิดและช่างสงสัยที่ไม่อาจต้านทานความท้าทายทางปัญญา.',
      'INFJ': 'ผู้เงียบขรึมและลึกลับ แต่มักเป็นอุดมคติที่สร้างแรงบันดาลใจและไม่ย่อท้อ.',
      'INFP': 'ผู้มีใจเป็นกวี ใจดี และใจบุญ มักอยากช่วยเหลือสิ่งดี ๆ.',
      'ENFJ': 'ผู้นำที่มีเสน่ห์และสร้างแรงบันดาลใจ สามารถตราตรึงผู้ฟังได้.',
      'ENFP': 'ผู้รักอิสระ กระตือรือร้น สร้างสรรค์ และเป็นมิตร พบเหตุผลที่จะยิ้มได้เสมอ.',
      'ISTJ': 'ผู้มีเหตุผลและปฏิบัติจริง ความน่าเชื่อถือเป็นจุดเด่น.',
      'ISFJ': 'ผู้ปกป้องที่ทุ่มเทและอบอุ่น พร้อมปกป้องคนที่รักเสมอ.',
      'ESTJ': 'ผู้บริหารที่ยอดเยี่ยม เก่งด้านการจัดการงานหรือคน.',
      'ESFJ': 'ผู้ใส่ใจ มีความเป็นสังคม และเป็นที่นิยม พร้อมช่วยเหลือผู้อื่นเสมอ.',
      'ISTP': 'นักทดลองที่กล้าหาญและปฏิบัติจริง เป็นผู้ชำนาญด้านเครื่องมือทุกชนิด.',
      'ISFP': 'ศิลปินผู้ยืดหยุ่นและมีเสน่ห์ พร้อมสำรวจและประสบการณ์ใหม่ ๆ เสมอ.',
      'ESTP': 'ผู้มีพลัง มีไหวพริบ และจับใจความเร็ว รักการใช้ชีวิตอย่างตื่นเต้น.',
      'ESFP': 'ผู้กระตือรือร้น มีพลัง และหลงใหล ชีวิตไม่เคยน่าเบื่อเมื่ออยู่กับพวกเขา.'
    };

    // Display the result
    const resultContainer = document.getElementById('result');
    if (resultContainer) {
      resultContainer.style.display = 'block';
      const description = descriptions[mbtiType] || '';
      resultContainer.innerHTML = `ผลลัพธ์ของคุณคือ <strong>${mbtiType}</strong><br><span>${description}</span><br><a href="${mbtiType.toLowerCase()}.html">อ่านเพิ่มเติมเกี่ยวกับ ${mbtiType}</a>`;
      // Scroll to result
      resultContainer.scrollIntoView({ behavior: 'smooth' });
    }
  });
});