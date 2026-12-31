/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    const set = new Set(nums);

    let maxCount = 0;

    for (const num of set) {
        if (!set.has(num - 1)) {

            let currentNum = num;
            let count = 1;
            while (set.has(currentNum + 1)) {
                currentNum++;
                count++;
            }

            maxCount = Math.max(maxCount, count);
        }
    }

    return maxCount;

};