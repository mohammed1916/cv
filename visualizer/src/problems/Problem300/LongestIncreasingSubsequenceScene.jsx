import './LongestIncreasingSubsequenceVisualizer.css'

// Unique scene for Problem 300: the nums row, the dp row, the i and j pointers and the
// comparison box. It reads only the frame it is given.
export default function LongestIncreasingSubsequenceScene({ step }) {
  const { nums, dp } = step
  const maxDp = Math.max(1, ...dp)
  const done = step.phase === 'done'
  const hasPair = step.i >= 0 && step.j >= 0

  return (
    <div className="lis-body">
      <div className="lis-arrays">
        <div className="lis-row-label">nums</div>
        <div className="lis-array-row">
          {nums.map((value, index) => {
            const isI = step.i === index
            const isJ = step.j === index
            const isMax = done && dp[index] === maxDp
            return (
              <div key={index} className="lis-col">
                <div className={`lis-cell nums-cell${isI ? ' curr-i' : ''}${isJ ? ' curr-j' : ''}${isMax ? ' max-cell' : ''}`}>{value}</div>
                <span className="lis-idx">{index}</span>
                <div className="lis-ptrs">
                  {isI && <span className="lis-ptr ptr-i">i</span>}
                  {isJ && <span className="lis-ptr ptr-j">j</span>}
                </div>
              </div>
            )
          })}
        </div>
        <div className="lis-row-label">dp</div>
        <div className="lis-array-row">
          {dp.map((value, index) => (
            <div key={index} className="lis-col">
              <div className={`lis-cell dp-cell${step.i === index ? ' curr-i' : ''}${done && value === maxDp ? ' max-dp' : ''}`}>{value}</div>
            </div>
          ))}
        </div>
      </div>
      {hasPair && (
        <div className={`lis-cmp-box${nums[step.j] < nums[step.i] ? ' match' : ' no-match'}`}>
          <span>
            nums[j]={nums[step.j]} {nums[step.j] < nums[step.i] ? '<' : '≥'} nums[i]={nums[step.i]}
            {nums[step.j] < nums[step.i] ? ` → candidate dp[${step.j}]+1 = ${dp[step.j] + 1}` : ' → skip'}
          </span>
        </div>
      )}
      {done && <div className="lis-result">LIS length = {step.result}</div>}
      <div className={`lis-status${done ? ' done' : ''}`}>{step.message}</div>
    </div>
  )
}
