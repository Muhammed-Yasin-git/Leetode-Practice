let missingNumber = function (nums) {
  let n = nums.length;

  let expectedSum = n * (n + 1) / 2;

  let actualSum = 0;

  for (let i = 0; i < nums.length; i++) {
    actualSum += nums[i]
  }

  return expectedSum - actualSum
};


let nums = [2,4,0,1]

console.log(missingNumber(nums))