import React, { useState } from 'react';

const questions = [
  { q: '中国共产党成立于哪一年？', options: ['1919年', '1921年', '1935年', '1949年'], answer: 1 },
  { q: '中共一大会址在哪里？', options: ['上海', '北京', '南昌', '广州'], answer: 0 },
  { q: '毛泽东的籍贯是哪里？', options: ['湖南韶山', '江西瑞金', '陕西延安', '贵州遵义'], answer: 0 },
  { q: '抗日战争全面爆发是在哪一年？', options: ['1931年', '1935年', '1937年', '1945年'], answer: 2 },
  { q: '中华人民共和国成立的时间是？', options: ['1945年10月1日', '1949年10月1日', '1950年5月1日', '1952年1月1日'], answer: 1 },
  { q: '“两弹一星”指的是？', options: ['原子弹、氢弹、人造卫星', '导弹、氢弹、空间站', '原子弹、导弹、潜艇', '氢弹、潜艇、卫星'], answer: 0 },
  { q: '改革开放是在哪一年开始的？', options: ['1976年', '1978年', '1980年', '1982年'], answer: 1 },
  { q: '中国共产党第十九次全国代表大会是在哪一年召开？', options: ['2015年', '2016年', '2017年', '2018年'], answer: 2 },
  { q: '“两个一百年”奋斗目标，第一个一百年是指哪一年？', options: ['2020年', '2049年', '2035年', '2050年'], answer: 0 },
  { q: '标志中国新民主主义革命胜利的事件是？', options: ['遵义会议', '抗日战争胜利', '解放战争胜利', '中华人民共和国成立'], answer: 3 }
];

export default function QuizApp() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (optionIndex) => {
    if (optionIndex === questions[current].answer) {
      setScore(score + 1);
    }
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 20, fontFamily: 'sans-serif' }}>
      <h1>党史知识问答</h1>
      {showScore ? (
        <div>
          <h2>答题结束！你的得分是 {score} / {questions.length}</h2>
        </div>
      ) : (
        <div>
          <h2>第 {current + 1} 题 / 共 {questions.length} 题</h2>
          <p>{questions[current].q}</p>
          {questions[current].options.map((opt, idx) => (
            <button key={idx} style={{ display: 'block', margin: '8px 0', padding: '8px 12px' }}
              onClick={() => handleAnswer(idx)}>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
