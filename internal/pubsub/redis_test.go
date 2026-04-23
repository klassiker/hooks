package pubsub_test

import (
	"testing"

	"github.com/alicebob/miniredis/v2"
	"github.com/klassiker/hooks/internal/pubsub"
	"github.com/redis/go-redis/v9"
)

func TestRedis_Publish_and_Receive(t *testing.T) {
	t.Parallel()

	var mini = miniredis.RunT(t)

	testPublishAndReceive(t, func() pubSub[any] {
		return pubsub.NewRedis[any](redis.NewClient(&redis.Options{Addr: mini.Addr()}))
	})
}

//	func TestRedis_RaceProvocation(t *testing.T) {
//		t.Parallel()
//
//		var mini = miniredis.RunT(t)
//
//		testRaceProvocation(t, func() pubSub[any] {
//			return pubsub.NewRedis[any](
//				redis.NewClient(&redis.Options{Addr: mini.Addr()}),
//				encDec,
//			)
//		})
//	}
